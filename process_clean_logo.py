import numpy as np
from PIL import Image

def process_clean_logo():
    input_path = "/Users/apple/.gemini/antigravity/brain/ec99410c-05ba-4a57-a981-37af3f19af45/uploaded_media_1769349221502.png"
    output_path = "public/images/logo-official.png"
    
    try:
        img = Image.open(input_path).convert("RGBA")
        print(f"Original Size: {img.size}")
        
        # 1. Trim Whitespace
        # Background is likely White (255,255,255) or Transparent (0,0,0,0)
        bg = Image.new(img.mode, img.size, (255, 255, 255, 0)) # Diff against transparent background
        diff = ImageChops.difference(img, bg)
        # diff = ImageChops.add(diff, diff, 2.0, -100) # Boost diff?
        # bbox = diff.getbbox()
        
        # Simpler: Use getbbox() if alpha is used.
        # If no alpha (white bg), use color diff.
        
        bbox = img.getbbox()
        if bbox:
            # Check if bbox is full image.
            if bbox == (0, 0, img.width, img.height):
                print("Full image alpha. Checking for White Background...")
                # Convert to grayscale
                gray = img.convert("L")
                gray_data = np.array(gray)
                
                # Assume content is DARKER/DIFFERENT than White (255)
                # Inverted logic: Find pixels < 250 (assuming pure white bg)
                # But logo has light blue.
                
                # Let's count "Corner Color" as background.
                corner = gray_data[0,0]
                print(f"Corner Pixel: {corner}")
                
                mask = np.abs(gray_data - corner) > 5
                
                if np.any(mask):
                    coords = np.argwhere(mask)
                    y0, x0 = coords.min(axis=0)
                    y1, x1 = coords.max(axis=0) + 1
                    print(f"Content Crop: {x0},{y0} - {x1},{y1}")
                    img = img.crop((x0, y0, x1, y1))
                else:
                     print("No content found via gray mask!")
            else:
                 print(f"Alpha Crop: {bbox}")
                 img = img.crop(bbox)
        
        # 2. Add Padding?
        # User said "only logo is present".
        # A tight crop is best for alignment.
        
        img.save(output_path)
        print(f"Saved optimized logo to {output_path} with size {img.size}")
        
    except Exception as e:
        print(f"Error: {e}")

# Need ImageChops
from PIL import ImageChops

if __name__ == "__main__":
    process_clean_logo()
