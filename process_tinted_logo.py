import numpy as np
from PIL import Image

def process_tinted_logo():
    # Use the uploaded file strictly
    input_path = "/Users/apple/.gemini/antigravity/brain/ec99410c-05ba-4a57-a981-37af3f19af45/uploaded_image_1769265756499.png"
    output_path = "public/images/logo-light-mode.png"
    
    try:
        img = Image.open(input_path).convert("RGBA")
        data = np.array(img)
        
        # Breakdown
        max_channel = np.max(data[..., :3], axis=2)
        r, g, b, a = data.T
        brightness = (r.astype(int) + g.astype(int) + b.astype(int)) / 3
        saturation = max_channel - np.min(data[..., :3], axis=2)
        
        # 1. Background Mask (Dark)
        bg_mask = max_channel < 40
        
        # 2. Text Mask (White/Grey)
        text_mask = (brightness > 150) & (saturation < 30)
        
        # 3. Icon Mask (The rest)
        icon_mask = (~bg_mask) & (~text_mask)
        
        new_data = np.zeros_like(data)
        
        # TEXT -> BLACK
        new_data[..., 0] = np.where(text_mask.T, 0, new_data[..., 0])
        new_data[..., 1] = np.where(text_mask.T, 0, new_data[..., 1])
        new_data[..., 2] = np.where(text_mask.T, 0, new_data[..., 2])
        new_data[..., 3] = np.where(text_mask.T, 255, new_data[..., 3])
        
        # ICON -> ELECTRIC BLUE (#3B82F6)
        # R=59, G=130, B=246
        # We replace color but keep alpha (or force opaque?)
        # Let's keep alpha if it was transparent, but usually icon is opaque.
        # User image might be anti-aliased.
        
        # Simple Tint: Replace RGB
        new_data[..., 0] = np.where(icon_mask.T, 59, new_data[..., 0])
        new_data[..., 1] = np.where(icon_mask.T, 130, new_data[..., 1])
        new_data[..., 2] = np.where(icon_mask.T, 246, new_data[..., 2])
        new_data[..., 3] = np.where(icon_mask.T, 255, new_data[..., 3])
        
        # Create Image
        processed_img = Image.fromarray(new_data.astype('uint8'))
        
        # Crop
        bbox = processed_img.getbbox()
        if bbox:
            processed_img = processed_img.crop(bbox)
            
        processed_img.save(output_path)
        print(f"Successfully created tinted {output_path}")
        
    except Exception as e:
        print(f"Error processing logo: {e}")

if __name__ == "__main__":
    process_tinted_logo()
