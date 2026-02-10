
from PIL import Image
import numpy as np

def make_horizontal():
    try:
        # Load the user's dark logo
        img = Image.open('public/images/logo-dark-theme.png').convert('RGBA')
        width, height = img.size
        
        # Assume roughly 50/50 split for Icon/Text in a stacked logo
        # But let's find the empty space in the middle to be safe
        arr = np.array(img)
        alpha = arr[:, :, 3]
        row_proj = np.sum(alpha, axis=1)
        
        # Find the largest vertical gap in the middle 50% of the image
        mid_start = int(height * 0.25)
        mid_end = int(height * 0.75)
        
        best_gap_y = -1
        max_gap_size = 0
        current_gap_start = -1
        
        for y in range(mid_start, mid_end):
            if row_proj[y] < 10: # Threshold for "empty"
                if current_gap_start == -1:
                    current_gap_start = y
            else:
                if current_gap_start != -1:
                    gap_size = y - current_gap_start
                    if gap_size > max_gap_size:
                        max_gap_size = gap_size
                        best_gap_y = current_gap_start + (gap_size // 2)
                    current_gap_start = -1
                    
        # If no gap found, just split at 50%
        split_y = best_gap_y if best_gap_y != -1 else height // 2
        print(f"Splitting at Y={split_y}")
        
        # Crop Top (Icon) and Bottom (Text)
        top_part = img.crop((0, 0, width, split_y))
        bottom_part = img.crop((0, split_y, width, height))
        
        # Trim whitespace from both
        top_bbox = top_part.getbbox()
        if top_bbox:
            top_part = top_part.crop(top_bbox)
            
        bottom_bbox = bottom_part.getbbox()
        if bottom_bbox:
            bottom_part = bottom_part.crop(bottom_bbox)
            
        # Create new Horizontal Image
        # Height = max of both heights
        # Width = sum of widths + padding
        padding = 40
        new_height = max(top_part.height, bottom_part.height)
        new_width = top_part.width + bottom_part.width + padding
        
        new_img = Image.new('RGBA', (new_width, new_height), (0, 0, 0, 0))
        
        # Center them vertically
        y_off_top = (new_height - top_part.height) // 2
        y_off_bot = (new_height - bottom_part.height) // 2
        
        new_img.paste(top_part, (0, y_off_top))
        new_img.paste(bottom_part, (top_part.width + padding, y_off_bot))
        
        new_img.save('public/images/logo-dark-horizontal.png')
        print(f"Created logo-dark-horizontal.png: {new_width}x{new_height}")
        
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    make_horizontal()
