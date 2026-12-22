#!/bin/sh
# Usage: ./set-domain.sh https://www.yourdomain.com
# Replaces the placeholder domain in index.html, robots.txt and sitemap.xml
[ -z "$1" ] && echo "Usage: ./set-domain.sh https://yourdomain.com" && exit 1
D="${1%/}"
for f in index.html robots.txt sitemap.xml; do
  sed -i "s|https://YOUR-DOMAIN.com|$D|g" "$f"
done
echo "Done: domain set to $D"
