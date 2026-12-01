FROM grafana/grafana:13.2.4

USER root
RUN apk add --no-cache jq
COPY --chmod=755 ./scripts/vault-entrypoint.sh /usr/local/bin/vault-entrypoint.sh
USER grafana

ENTRYPOINT ["/usr/local/bin/vault-entrypoint.sh"]
