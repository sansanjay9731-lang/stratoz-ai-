import numpy as np
from PIL import Image

def process_official_logo_refined():
    input_path = "/Users/apple/.gemini/antigravity/brain/ec99410c-05ba-4a57-a981-37af3f19af45/uploaded_image_1769319723404.png"
    output_path = "public/images/logo-official.png"
    
    try:
        img = Image.open(input_path).convert("RGBA")
        data = np.array(img)
        
        # Analyze Brightness
        # Icon is Blue/White. Text is White (in the user screenshot it was Stratoz AI).
        # Background is likely dark/black or transparent-black.
        
        # Calculate brightness
        # (R+G+B)/3
        brightness = np.mean(data[..., :3], axis=2)
        
        # Find pixels that are "Bright"
        # Since text/icon are likely > 50 brightness.
        # Background (if black) is < 20.
        
        # Let's say anything > 30 is content.
        rows = np.any(brightness > 30, axis=1)
        cols = np.any(brightness > 30, axis=0)
        
        if not np.any(rows) or not np.any(cols):
            print("No bright content found. Adjusting threshold...")
            # Maybe it's not black background?
            # Let's try standard trim again but more aggressive?
            return

        ymin, ymax = np.where(rows)[0][[0, -1]]
        xmin, xmax = np.where(cols)[0][[0, -1]]
        
        print(f"Proposed Crop: {xmin},{ymin} to {xmax},{ymax}")
        
        # Crop
        img_cropped = img.crop((xmin, ymin, xmax + 1, ymax + 1))
        
        # Optional: Make Background Transparent?
        # If the user wants "only logo", the background should probably be removed.
        # Let's assume the background is uniform black (0,0,0) or dark.
        # We can try to make dark pixels transparent.
        
        crop_data = np.array(img_cropped)
        # Create mask for dark pixels
        # If R,G,B are all < 30 -> Transparent
        r, g, b, a = crop_data.T
        dark_mask = (r < 30) & (g < 30) & (b < 30)
        
        crop_data[..., 3] = np.where(dark_mask.T, 0, 255) # Alpha 0 if dark, else 255
        
        final_img = Image.fromarray(crop_data)
        
        final_img.save(output_path)
        print(f"Saved refined logo to {output_path} with size {final_img.size}")
        
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    process_official_logo_refined()
