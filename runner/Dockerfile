FROM mcr.microsoft.com/playwright:v1.66.0-noble

ARG DENO_VERSION

RUN apt-get update \
  && apt-get install -y --no-install-recommends ffmpeg gh git jq openjdk-21-jre-headless python3 unzip webp \
  && rm -rf /var/lib/apt/lists/* \
  && curl -fsSL https://deno.land/install.sh | DENO_INSTALL=/usr/local sh -s "v${DENO_VERSION}" \
  && npm install -g @anthropic-ai/claude-code

WORKDIR /runner
RUN npm install playwright@1.66.0
COPY entrypoint.sh playbook.md shot.mjs ./

RUN mkdir -p /work /home/pwuser/.claude && chown -R pwuser:pwuser /work /home/pwuser
USER pwuser
ENV HOME=/home/pwuser
WORKDIR /work
ENTRYPOINT ["bash", "/runner/entrypoint.sh"]
