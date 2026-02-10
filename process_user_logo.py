import numpy as np
from PIL import Image, ImageEnhance

def process_user_logo():
    input_path = "/Users/apple/.gemini/antigravity/brain/ec99410c-05ba-4a57-a981-37af3f19af45/uploaded_image_1769265756499.png"
    output_path = "public/images/logo-light-mode.png"
    
    try:
        img = Image.open(input_path).convert("RGBA")
        data = np.array(img)
        
        # 1. Identify Masks (Same as before)
        max_channel = np.max(data[..., :3], axis=2)
        r, g, b, a = data.T
        brightness = (r.astype(int) + g.astype(int) + b.astype(int)) / 3
        saturation = max_channel - np.min(data[..., :3], axis=2)
        
        bg_mask = max_channel < 40
        text_mask = (brightness > 180) & (saturation < 20)
        icon_mask = (~bg_mask) & (~text_mask)
        
        new_data = np.zeros_like(data)
        
        # Text -> Black
        new_data[..., 0] = np.where(text_mask.T, 0, new_data[..., 0])
        new_data[..., 1] = np.where(text_mask.T, 0, new_data[..., 1])
        new_data[..., 2] = np.where(text_mask.T, 0, new_data[..., 2])
        new_data[..., 3] = np.where(text_mask.T, 255, new_data[..., 3])
        
        # Icon -> Boosted Color
        # We need to process closest "Icon" pixels to make them pop.
        # Simple boost: Scale RGB values where mask is true.
        
        icon_r = data[..., 0]
        icon_g = data[..., 1]
        icon_b = data[..., 2]
        
        # Factor to make it visible against white. 
        # If it's dark blue (e.g. 10, 10, 50), we want maybe (50, 50, 200).
        # Linear scaling?
        scale = 2.5 
        
        new_data[..., 0] = np.where(icon_mask.T, np.clip(icon_r * scale, 0, 255), new_data[..., 0])
        new_data[..., 1] = np.where(icon_mask.T, np.clip(icon_g * scale, 0, 255), new_data[..., 1])
        new_data[..., 2] = np.where(icon_mask.T, np.clip(icon_b * scale, 0, 255), new_data[..., 2])
        new_data[..., 3] = np.where(icon_mask.T, 255, new_data[..., 3])
        
        # Create Image
        processed_img = Image.fromarray(new_data.astype('uint8'))
        
        # Crop
        bbox = processed_img.getbbox()
        if bbox:
            processed_img = processed_img.crop(bbox)
            
        processed_img.save(output_path)
        print(f"Successfully created {output_path}")
        
    except Exception as e:
        print(f"Error processing logo: {e}")

if __name__ == "__main__":
    process_user_logo()
