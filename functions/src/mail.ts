import nodemailer from 'nodemailer'

import { DEFAULT_FROM, SMTP_CONNECTION_URI } from './config'

export const sendMail = async (
  to: string | undefined,
  subject: string,
  body: string | { text: string; html: string }
) => {
  try {
    await nodemailer.createTransport(SMTP_CONNECTION_URI.value()).sendMail({
      from: DEFAULT_FROM.value(),
      to,
      subject,
      ...(typeof body === 'string' ? { text: body } : body)
    })
  } catch (error) {
    console.error('sendMail failed:', error)
    throw new Error('Email could not be sent')
  }
}
