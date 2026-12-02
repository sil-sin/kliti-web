FROM node:22-bookworm-slim

RUN apt-get update \
  && apt-get install -y --no-install-recommends ca-certificates wget \
  && wget -qO /tmp/megacmd.deb https://mega.nz/linux/repo/Debian_12/amd64/megacmd-Debian_12_amd64.deb \
  && apt-get install -y --no-install-recommends /tmp/megacmd.deb \
  && rm /tmp/megacmd.deb \
  && rm -rf /var/lib/apt/lists/*

USER node
WORKDIR /home/node
COPY server.js .
CMD ["node", "server.js"]
