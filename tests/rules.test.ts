import { readFileSync } from 'node:fs'
import {
  assertFails,
  assertSucceeds,
  initializeTestEnvironment,
  type RulesTestEnvironment,
} from '@firebase/rules-unit-testing'
import { doc, getDoc, setDoc, updateDoc } from 'firebase/firestore'
import { afterAll, beforeAll, beforeEach, describe, it } from 'vitest'

let env: RulesTestEnvironment

const admin = (photographerId: string) => ({ role: 'admin', photographerId })
const as = (uid: string, claims?: Record<string, string>) =>
  env.authenticatedContext(uid, claims).firestore()
const adminP1 = () => as('k', admin('p1'))
const adminP2 = () => as('k2', admin('p2'))

beforeAll(async () => {
  env = await initializeTestEnvironment({
    projectId: 'kliti-web',
    firestore: { rules: readFileSync('firestore.rules', 'utf8') },
  })
})

afterAll(() => env.cleanup())

beforeEach(async () => {
  await env.clearFirestore()
  await env.withSecurityRulesDisabled(async (ctx) => {
    const db = ctx.firestore()
    await setDoc(doc(db, 'photographers/p1'), { name: 'Klidi' })
    await setDoc(doc(db, 'users/a'), { photographerId: 'p1' })
    await setDoc(doc(db, 'users/b'), { photographerId: 'p1' })
    await setDoc(doc(db, 'galleries/g1'), { clientUid: 'a', photographerId: 'p1' })
    await setDoc(doc(db, 'galleries/g1/photos/x'), { fileName: 'x.jpg' })
    await setDoc(doc(db, 'orders/o1'), {
      clientUid: 'a',
      galleryId: 'g1',
      photographerId: 'p1',
    })
  })
})

describe('client', () => {
  it('reads own user doc', () =>
    assertSucceeds(getDoc(doc(as('a'), 'users/a'))))

  it('cannot read other user doc', () =>
    assertFails(getDoc(doc(as('a'), 'users/b'))))

  it('reads own gallery and its photos', async () => {
    await assertSucceeds(getDoc(doc(as('a'), 'galleries/g1')))
    await assertSucceeds(getDoc(doc(as('a'), 'galleries/g1/photos/x')))
  })

  it('cannot read other client gallery or photos', async () => {
    await assertFails(getDoc(doc(as('b'), 'galleries/g1')))
    await assertFails(getDoc(doc(as('b'), 'galleries/g1/photos/x')))
  })

  it('reads own order, not others', async () => {
    await assertSucceeds(getDoc(doc(as('a'), 'orders/o1')))
    await assertFails(getDoc(doc(as('b'), 'orders/o1')))
  })

  it('cannot read photographers', () =>
    assertFails(getDoc(doc(as('a'), 'photographers/p1'))))
})

describe('admin', () => {
  it('reads docs of own photographerId', async () => {
    const db = adminP1()
    await assertSucceeds(getDoc(doc(db, 'photographers/p1')))
    await assertSucceeds(getDoc(doc(db, 'users/a')))
    await assertSucceeds(getDoc(doc(db, 'galleries/g1')))
    await assertSucceeds(getDoc(doc(db, 'galleries/g1/photos/x')))
    await assertSucceeds(getDoc(doc(db, 'orders/o1')))
  })

  it('of p2 cannot read p1 docs', async () => {
    const db = adminP2()
    await assertFails(getDoc(doc(db, 'photographers/p1')))
    await assertFails(getDoc(doc(db, 'users/a')))
    await assertFails(getDoc(doc(db, 'galleries/g1')))
    await assertFails(getDoc(doc(db, 'galleries/g1/photos/x')))
    await assertFails(getDoc(doc(db, 'orders/o1')))
  })

  it('claim without admin role grants nothing', () =>
    assertFails(
      getDoc(doc(as('z', { photographerId: 'p1' }), 'galleries/g1')),
    ))
})

describe('writes', () => {
  it('nobody can write any doc from the client SDK', async () => {
    const paths = [
      'photographers/p1',
      'users/a',
      'galleries/g1',
      'galleries/g1/photos/x',
      'orders/o1',
      'users/new',
    ]
    for (const db of [as('a'), as('b'), adminP1()]) {
      for (const path of paths) {
        await assertFails(setDoc(doc(db, path), { photographerId: 'p1' }))
        await assertFails(updateDoc(doc(db, path), { photographerId: 'p1' }))
      }
    }
  })
})

describe('unauthenticated', () => {
  it('reads fail', async () => {
    const db = env.unauthenticatedContext().firestore()
    for (const path of [
      'photographers/p1',
      'users/a',
      'galleries/g1',
      'galleries/g1/photos/x',
      'orders/o1',
    ]) {
      await assertFails(getDoc(doc(db, path)))
    }
  })
})
