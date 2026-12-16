# Workflow lab
Interactive viewer for two recovered ComfyUI **API prompt graphs** from Fieldwork's original workflow exports. A DAG layout computes dependency depth from each actual node; select a node to inspect its parameters and connected inputs. The source JSON is downloadable; it is not a UI workflow file. Motion's input image and both output prefixes have been generalized for public use. Models and media are not included.

Run `python -m http.server 8080` here. Real execution requires matching ComfyUI versions, custom nodes, model weights and compatible GPU hardware. These graphs have been structurally validated, not rerun on a GPU in this export.

The Jaldi subfolder contains the original Python/FFmpeg visual timing and edit scripts, with notes on adapting the publicly available Wan 2.2 template. The original adapted template files and stock input image are not redistributed here.
