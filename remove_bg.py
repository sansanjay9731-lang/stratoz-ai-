
import sys
from PIL import Image

def remove_background(input_path, output_path, threshold=30):
    img = Image.open(input_path).convert("RGBA")
    datas = img.getdata()

    newData = []
    # Get the background color from the top-left pixel
    bg_color = datas[0]
    
    # Check if pixel is close to background color
    def is_bg(pixel, bg, thres):
        return (abs(pixel[0] - bg[0]) < thres and
                abs(pixel[1] - bg[1]) < thres and
                abs(pixel[2] - bg[2]) < thres)

    for item in datas:
        if is_bg(item, bg_color, threshold):
            newData.append((255, 255, 255, 0)) # Transparent
        else:
            newData.append(item)

    img.putdata(newData)
    img.save(output_path, "PNG")
    print(f"Saved to {output_path}")

input_file = "/Users/apple/.gemini/antigravity/brain/cf2b2ded-145f-424b-a335-dbef00432283/uploaded_image_1768059452221.png"
output_file = "public/images/logo-full.png"

remove_background(input_file, output_file)
