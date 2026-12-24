BE="C:/Program Files/Google/Chrome/Application/chrome.exe"
npx remotion render src/index.ts KitchenShort out/kitchen/gosholer-age-ranna_9x16_60fps.mp4 --codec=h264 --crf=17 --pixel-format=yuv420p --audio-codec=aac --audio-bitrate=256k --concurrency=4 --browser-executable="$BE" > out/kitchen/render3.log 2>&1
npx remotion render src/index.ts SandalShort out/sandal/new-sandal_9x16_60fps.mp4 --codec=h264 --crf=17 --pixel-format=yuv420p --audio-codec=aac --audio-bitrate=256k --concurrency=4 --browser-executable="$BE" > out/sandal/render3.log 2>&1
npx remotion still src/index.ts KitchenThumbYT out/kitchen/thumbnail_youtube_shorts.jpg --image-format=jpeg --jpeg-quality=92 --browser-executable="$BE" > /dev/null 2>&1
npx remotion still src/index.ts KitchenThumbFB out/kitchen/thumbnail_facebook_reels.jpg --image-format=jpeg --jpeg-quality=92 --browser-executable="$BE" > /dev/null 2>&1
echo done > out/all.done
