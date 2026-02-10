import numpy as np
from PIL import Image, ImageDraw

def process_flood_fill_logo():
    input_path = "/Users/apple/.gemini/antigravity/brain/ec99410c-05ba-4a57-a981-37af3f19af45/uploaded_image_1769265756499.png"
    output_path = "public/images/logo-final.png" # New filename to bust cache
    
    try:
        img = Image.open(input_path).convert("RGBA")
        width, height = img.size
        
        # 1. Flood Fill from corners to identify background
        # We need a binary mask of "Background".
        # Let's use ImageDraw.floodfill logic manually or via library?
        # PIL's floodfill fills color. We can fill on a temp image.
        
        # Create a temp grayscale image for analysis
        gray = img.convert("L")
        # Threshold to binary for flood fill tolerance?
        # The background is likely very dark. 
        # Let's assume pixels < 20 are "potential background".
        
        # Better approach:
        # Create a "Background Mask" image initialized to 0.
        # Flood fill from (0,0) on the original image (with color distance check)?
        # Simpler:
        # Just assume (0,0) is background. 
        # Check all pixels connected to (0,0) that are "Similar" to (0,0).
        
        # Let's use simple logic:
        # Pixels < 20 brightness are "Dark".
        # Pixels > 20 are "Content".
        # The icon is "Dark" (max 26). This is the problem.
        # So Thresholding is dangerous.
        
        # What distinguishes Icon from BG?
        # Maybe Icon is NOT connected to the edges?
        
        # Let's try simple range boost.
        # If we just multiply EVERY pixel by 10, does the icon separate from BG?
        # If BG is 0, 0*10 = 0.
        # If Icon is 10, 10*10 = 100.
        # Separation increases!
        
        data = np.array(img).astype(float)
        # Multiply RGB by 5
        data[..., :3] *= 5.0
        # Clip to 255
        data[..., :3] = np.clip(data[..., :3], 0, 255)
        
        # Now analyze this boosted data.
        # BG should still be Black (if it was 0).
        # Icon should now be visible (gray/blue).
        
        # Now define mask on Boosted Data.
        max_channel = np.max(data[..., :3], axis=2)
        r, g, b, a = data.T
        brightness = (r + g + b) / 3
        saturation = max_channel - np.min(data[..., :3], axis=2)
        
        # BG Mask: Still very dark?
        # If input BG was slightly noisy (1, 2, 3), boosted is (5, 10, 15).
        # Let's say BG is < 30 on boosted.
        bg_mask = max_channel < 30
        
        # Text Mask: Bright White
        text_mask = brightness > 200
        
        # Icon Mask: Not BG and Not Text
        icon_mask = (~bg_mask) & (~text_mask)
        
        # --- GENERATE OUTPUT ---
        final_data = np.zeros_like(data)
        
        # TEXT -> BLACK (0,0,0,255)
        final_data[..., 3] = np.where(text_mask.T, 255, final_data[..., 3])
        # RGB 0
        
        # ICON -> ELECTRIC BLUE
        final_data[..., 0] = np.where(icon_mask.T, 59, final_data[..., 0])  # R
        final_data[..., 1] = np.where(icon_mask.T, 130, final_data[..., 1]) # G
        final_data[..., 2] = np.where(icon_mask.T, 246, final_data[..., 2]) # B
        final_data[..., 3] = np.where(icon_mask.T, 255, final_data[..., 3]) # Alpha
        
        # Create Image
        processed_img = Image.fromarray(final_data.astype('uint8'))
        
        # Crop
        bbox = processed_img.getbbox()
        if bbox:
            processed_img = processed_img.crop(bbox)
            
        processed_img.save(output_path)
        print(f"Successfully created {output_path}")

    except Exception as e:
        print(f"Error processing logo: {e}")

if __name__ == "__main__":
    process_flood_fill_logo()
