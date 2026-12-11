# Kali-based attacker box for the EHE system-hacking lab.
# Tools are baked in at build time, so the running container needs NO internet
# and can sit on a fully isolated Docker network with the target.
FROM kalilinux/kali-rolling:latest

ENV DEBIAN_FRONTEND=noninteractive

# Core CLI pentest tools from Kali's repos. No GUI, no wireless, no hardware.
RUN apt-get update && apt-get install -y --no-install-recommends \
        nmap \
        metasploit-framework \
        hydra \
        john \
        sqlmap \
        netcat-traditional \
        iproute2 \
        iputils-ping \
        dnsutils \
        curl \
        ca-certificates \
        less \
        vim-tiny \
    && apt-get clean \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /root

# Stay up so students can `docker compose exec attacker bash`.
CMD ["sleep", "infinity"]
