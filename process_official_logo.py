import numpy as np
from PIL import Image

def process_official_logo():
    input_path = "/Users/apple/.gemini/antigravity/brain/ec99410c-05ba-4a57-a981-37af3f19af45/uploaded_image_1769319723404.png"
    output_path = "public/images/logo-official.png"
    
    try:
        img = Image.open(input_path).convert("RGBA")
        print(f"Original Size: {img.size}")
        
        # 1. Crop to Content (Trim whitespace)
        # Assuming the logo is on a uniform background (likely white or transparent).
        # If it's a screenshot, we might need to be smarter.
        # Let's try standard bbox crop first.
        
        # If the image is a screenshot, it might have a lot of white/grey background.
        # We want to crop to the distinct pixels.
        
        # Convert to numpy
        data = np.array(img)
        
        # Check standard bbox (alpha channel)
        bbox = img.getbbox()
        if bbox:
            print(f"Alpha BBox: {bbox}")
            # If bbox is the whole image, alpha might be full opaque.
            # Then we need to crop by color difference.
            if bbox == (0, 0, img.width, img.height):
                print("Alpha is full. Converting to Grayscale to find content...")
                gray = img.convert("L")
                gray_data = np.array(gray)
                # Assuming background is whitish (> 240) or dark?
                # Let's detect background color from corners.
                corner_color = gray_data[0,0]
                print(f"Corner Color: {corner_color}")
                
                # Mask: pixels differing from corner
                # Tolerance 10
                mask = np.abs(gray_data - corner_color) > 10
                
                # Find coords
                coords = np.argwhere(mask)
                if coords.size > 0:
                    y0, x0 = coords.min(axis=0)
                    y1, x1 = coords.max(axis=0) + 1
                    print(f"Content Box: {x0},{y0} - {x1},{y1}")
                    img = img.crop((x0, y0, x1, y1))
                else:
                    print("No content found against background!")
            else:
                img = img.crop(bbox)
        
        # Save
        img.save(output_path)
        print(f"Saved optimized logo to {output_path} with size {img.size}")
        
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    process_official_logo()
