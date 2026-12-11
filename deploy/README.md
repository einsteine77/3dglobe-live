# Deploying on Proxmox (LXC + nginx)

The site is plain static files, so any web server works. This is the setup used for www.3dglobe.live.

1. Create a small Debian 12 container (1 core, 256 MB RAM, 2 GB disk is plenty):

   ```
   pct create <ctid> local:vztmpl/debian-12-standard_12.12-1_amd64.tar.zst \
     --hostname population-globe --cores 1 --memory 256 --swap 256 \
     --rootfs local-lvm:2 --net0 name=eth0,bridge=vmbr0,ip=<ip>/24,gw=<gateway> \
     --unprivileged 1 --features nesting=1 --onboot 1
   pct start <ctid>
   ```

2. Install nginx inside it:

   ```
   pct exec <ctid> -- bash -c "apt-get update && apt-get install -y nginx"
   ```

3. Copy everything in `site/` to `/var/www/population-globe/`, copy `nginx-site.conf` to `/etc/nginx/sites-available/population-globe`, enable it, remove the default site and reload nginx.

4. Point the domain at the container, for example through a Cloudflare Tunnel to `http://<ip>:80`. The config redirects the bare domain to `https://www.3dglobe.live`; change `server_name` and the redirect if you use another domain.
