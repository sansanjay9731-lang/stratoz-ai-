
from PIL import Image
import numpy as np

def make_horizontal_v2():
    try:
        # Load the user's dark logo
        img = Image.open('public/images/logo-dark-theme.png').convert('RGBA')
        width, height = img.size
        
        arr = np.array(img)
        alpha = arr[:, :, 3]
        row_proj = np.sum(alpha, axis=1)
        
        # Determine split like before
        mid_start = int(height * 0.25)
        mid_end = int(height * 0.75)
        best_gap_y = -1
        max_gap_size = 0
        current_gap_start = -1
        
        for y in range(mid_start, mid_end):
            if row_proj[y] < 10:
                if current_gap_start == -1: current_gap_start = y
            else:
                if current_gap_start != -1:
                    gap_size = y - current_gap_start
                    if gap_size > max_gap_size:
                        max_gap_size = gap_size
                        best_gap_y = current_gap_start + (gap_size // 2)
                    current_gap_start = -1
        
        split_y = best_gap_y if best_gap_y != -1 else height // 2
        
        # Crop & Trim
        icon_part = img.crop((0, 0, width, split_y))
        text_part = img.crop((0, split_y, width, height))
        
        icon_bbox = icon_part.getbbox()
        if icon_bbox: icon_part = icon_part.crop(icon_bbox)
        
        text_bbox = text_part.getbbox()
        if text_bbox: text_part = text_part.crop(text_bbox)
        
        print(f"Original Icon Size: {icon_part.size}")
        print(f"Original Text Size: {text_part.size}")
        
        # RESIZE ICON TO MATCH TEXT HEIGHT (Adjustable ratio)
        # Making icon 1.1x text height for balance
        target_icon_height = int(text_part.height * 1.1) 
        scale_factor = target_icon_height / icon_part.height
        new_icon_width = int(icon_part.width * scale_factor)
        
        icon_part_resized = icon_part.resize((new_icon_width, target_icon_height), Image.Resampling.LANCZOS)
        print(f"Resized Icon Size: {icon_part_resized.size}")
        
        # Construct New Horizontal Image
        padding = 50 # Increase padding for clarity
        new_height = max(icon_part_resized.height, text_part.height)
        new_width = icon_part_resized.width + padding + text_part.width
        
        new_img = Image.new('RGBA', (new_width, new_height), (0, 0, 0, 0))
        
        # Center vertically
        y_off_icon = (new_height - icon_part_resized.height) // 2
        y_off_text = (new_height - text_part.height) // 2
        
        new_img.paste(icon_part_resized, (0, y_off_icon))
        new_img.paste(text_part, (icon_part_resized.width + padding, y_off_text))
        
        output_path = 'public/images/logo-dark-horizontal-v2.png'
        new_img.save(output_path)
        print(f"Created {output_path}: {new_width}x{new_height}")
        
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    make_horizontal_v2()
