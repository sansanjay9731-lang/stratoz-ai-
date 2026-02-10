from PIL import Image, ImageOps
import numpy as np

def process_logo():
    input_path = "public/images/logo-exact.png"
    output_path = "public/images/logo-text-black.png"
    
    try:
        # Load image
        img = Image.open(input_path).convert("RGBA")
        
        # 1. Crop: We need to find where the text starts.
        # The icon is on the left. Let's guess the split point or find it dynamically?
        # Visual check suggested text starts after the icon.
        # Let's start by processing colors to make separation easier.
        
        # Convert to numpy array
        data = np.array(img)
        
        # 2. Color Logic:
        # The text is White (R=255, G=255, B=255)
        # The background is Dark (low RGB).
        # We want White -> Black (0,0,0,255)
        # We want Dark -> Transparent (0,0,0,0)
        
        # Threshold: identifying "Text" pixels (high brightness)
        # Calculate brightness
        r, g, b, a = data.T
        brightness = (r.astype(int) + g.astype(int) + b.astype(int)) / 3
        
        # Mask for Text (Bright pixels)
        text_mask = brightness > 150 
        
        # Create new RGBA array
        new_data = np.zeros_like(data)
        
        # Set Text pixels to BLACK (0,0,0,255)
        # Alpha is 255 (fully opaque) where mask is true
        new_data[..., 3] = np.where(text_mask.T, 255, 0) # Alpha channel
        new_data[..., 0] = 0 # R = 0
        new_data[..., 1] = 0 # G = 0
        new_data[..., 2] = 0 # B = 0
        
        # 3. Create Clean Text Image
        processed_img = Image.fromarray(new_data)
        
        # 4. Smart Crop: Auto-crop to remove empty space (transparent areas)
        bbox = processed_img.getbbox()
        if bbox:
            processed_img = processed_img.crop(bbox)
            
            # 5. Remove the Icon part (if it was bright and got included)
            # The icon also has bright parts (cyan/white).
            # We assume the Icon is on the Left and Text on the Right.
            # We can split by finding the largest gap?
            # Or just assume the text is the wider part on the right.
            
            # Let's save the full cropped versions first and see, 
            # OR we can manually crop the left side if we know pixel counts.
            # The icon is roughly square.
            # Let's split width roughly. 
            # Actually, the user wants "Text". 
            # If we crop the Left 25% of the width, we likely remove the icon.
            
            w, h = processed_img.size
            # Heuristic: Cut off the left part where the icon usually sits.
            # But "S" might be close.
            # Let's just save this HIGH CONTRAST transparent image and let CSS crop it easier
            # because now it has TRANSPARENT background, so no "Box" artifacts!
            # And we can just overlap the icon without issues.
            
            pass
            
        processed_img.save(output_path)
        print(f"Successfully created {output_path}")
        
    except Exception as e:
        print(f"Error processing logo: {e}")

if __name__ == "__main__":
    process_logo()
