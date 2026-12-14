FROM node:24-bookworm-slim AS node
FROM python:3.12-slim-bookworm

COPY --from=node /usr/local/ /usr/local/
RUN apt-get update \
    && apt-get install -y --no-install-recommends \
        build-essential ca-certificates curl git less openssh-client procps unzip \
    && rm -rf /var/lib/apt/lists/* \
    && useradd --create-home --shell /bin/bash --uid 1000 vscode

USER vscode
