import numpy as np
from PIL import Image

def process_smart_extraction():
    input_path = "/Users/apple/.gemini/antigravity/brain/ec99410c-05ba-4a57-a981-37af3f19af45/uploaded_image_1769319723404.png"
    output_path = "public/images/logo-official.png"
    
    try:
        img = Image.open(input_path).convert("RGBA")
        data = np.array(img)
        
        # 1. Find the Icon (Vibrant Blue/Purple)
        # HSL might be better, but let's try simple RGB thresholds.
        # Blueish: R < G < B or similar?
        # The icon hash distinct color.
        # Let's look for saturation.
        
        max_c = np.max(data[..., :3], axis=2)
        min_c = np.min(data[..., :3], axis=2)
        saturation = max_c - min_c
        
        # Icon is highly saturated. Background/Text is low saturation (White/Grey/Black).
        # Threshold Saturation > 30?
        icon_mask = saturation > 40
        
        if not np.any(icon_mask):
            print("No vibrant icon found!")
            return

        # Get Icon BBox
        coords = np.argwhere(icon_mask)
        y0, x0 = coords.min(axis=0)
        y1, x1 = coords.max(axis=0)
        
        print(f"Icon found at: {x0},{y0} - {x1},{y1}")
        
        # 2. Find Text (Black/Dark) nearby
        # Text should be to the Right of the Icon.
        # It should be roughly the same height (or centered vertically).
        # It is Dark (Low brightness) and Low Saturation.
        
        brightness = np.mean(data[..., :3], axis=2)
        
        # Dark pixels: Brightness < 80?
        # Low Sat: Saturation < 30
        dark_mask = (brightness < 80) & (saturation < 30)
        
        # We only care about dark pixels to the RIGHT of the icon (x > x1)
        # And within reasonable vertical range (y0 - 20 to y1 + 20)
        
        # Define search area for text
        search_region_mask = np.zeros_like(dark_mask)
        # Limit Y range
        search_region_mask[max(0, y0-20): min(img.height, y1+20), x1:img.width] = True
        
        text_pixels = dark_mask & search_region_mask
        
        if np.any(text_pixels):
            t_coords = np.argwhere(text_pixels)
            ty0, tx0 = t_coords.min(axis=0)
            ty1, tx1 = t_coords.max(axis=0)
            print(f"Text found at: {tx0},{ty0} - {tx1},{ty1}")
            
            # Combine BBoxes
            # Final Box: Icon Left, Icon Top/Text Top, Text Right, Icon Bottom/Text Bottom
            fx0 = x0
            fy0 = min(y0, ty0)
            fx1 = tx1
            fy1 = max(y1, ty1)
            
            # Add some padding
            padding = 10
            fx0 = max(0, fx0 - padding)
            fy0 = max(0, fy0 - padding)
            fx1 = min(img.width, fx1 + padding)
            fy1 = min(img.height, fy1 + padding)
            
            print(f"Final Crop: {fx0},{fy0} - {fx1},{fy1}")
            
            crop_img = img.crop((fx0, fy0, fx1, fy1))
            
            # 3. Transparentize Background
            # Assume background is White/Light Grey.
            # We want to keep Icon (Sat > 40) and Text (Dark).
            # Everything else (High Brightness, Low Sat) -> Transparent.
            
            c_data = np.array(crop_img)
            c_max = np.max(c_data[..., :3], axis=2)
            c_min = np.min(c_data[..., :3], axis=2)
            c_sat = c_max - c_min
            c_bright = np.mean(c_data[..., :3], axis=2)
            
            # Keep: (Sat > 30) OR (Brightness < 100)
            # Remove: (Sat <= 30) AND (Brightness >= 100)
            
            # Adjust thresholds carefully.
            # Text is Dark (<80).
            # Icon is Saturated (>40).
            # Background is Bright (>200) and Low Sat.
            
            remove_mask = (c_sat < 20) & (c_bright > 180)
            
            # Soften edges? Hard mask for now.
            c_data[..., 3] = np.where(remove_mask, 0, 255)
            
            final_logo = Image.fromarray(c_data)
            final_logo.save(output_path)
            print(f"Saved extracted logo to {output_path}")
            
        else:
            print("No text found! Cropping just the icon?")
            # Fallback: Just crop icon + some width?
            # User said "only logo is present".
            # Maybe the text wasn't found.
            pass

    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    process_smart_extraction()
