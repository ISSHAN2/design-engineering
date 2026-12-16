# Jaldi the Late | First video test

Use a Windows PC with Python 3, Pillow (py -m pip install Pillow), FFmpeg with libx264 and drawtext on PATH, and a current ComfyUI install. Run commands inside this folder. No API keys. The Python scripts also run on Linux with DejaVu Sans Bold.

## 1 / Gameplay
Generate gameplay.mp4 with runner.py; then watch the result. This silent 8s animatic is a timing reference, with simple placeholder art. Run py runner.py to rebuild it. At 2s the runner commits to Fame. From 3s the money lane curves toward him. Each coin increments the total upon arrival. The captions are proposed copy, not attributed quotes.
For an AI art test only, open the linked Wan 2.2 template in ComfyUI, replace the sample input with your own 9:16 rear-view game still without text and queue. This 3s clip is a separate visual study. It does not drive the animatic. Reject lane drift, foot sliding and invented obstacles. For the finished 8s section record the sequence in-engine, with the HUD and coins rendered by the game. Match the animatic timing. Keep a concept label if simulated.
## 2 / Ad
Open a separate copy of the linked Wan 2.2 template in ComfyUI. Replace the stock image slot with an original 9:16 close-up of the same runner at the fork. Use the model links note in the graph. Both graphs share weights. Source template https://github.com/Comfy-Org/workflow_templates/blob/main/templates/video_wan2_2_14B_i2v.json
Wan 2.2 I2V 14B. Draft at 432x768, 3s at 16fps. Verify settings after import. Try three seeds, select the clearest glance and freeze the seed. For the final pass try 720x1280 if memory permits. Your own ComfyUI output can also replace hook.mp4.
Save the chosen take as hook.mp4. Run py edit.py hook.mp4 gameplay.mp4 to create ad.mp4. Replace gameplay.mp4 with a finished 8s portrait take for production. The edit center-crops, trims or freezes short inputs. 2s hook + 8s mechanic + 2s card. Silent 720x1280 30fps preview. For 1080x1920 delivery scale the output or rebuild the edit with proportionally scaled captions. Add a brief pause before the first coin, then nine ascending coin sounds and an original voice line in your editor. Keep claims accurate. Change the final CTA in edit.py to match the actual availability of the game.
Test the same footage with a second hook showing the empty money lane first. Compare signups per landing-page visit and eventually second runs per player. Use the same audience and CTA. No ad spend needed for preview.

The adapted source-template copies are not included in this public export. Use the upstream template and your own input images.
