docker run --rm --network host \
  -v "$(pwd):/work/" \
  -w /work/ \
  -it mcr.microsoft.com/playwright:v1.65.2 \
  npx playwright test --update-snapshots