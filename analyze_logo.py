
import numpy as np
from PIL import Image

def analyze_logo():
    img = Image.open('public/images/logo-dark-theme.png').convert('RGBA')
    arr = np.array(img)
    alpha = arr[:, :, 3]

    # Row projection (sum of alpha per row)
    row_proj = np.sum(alpha, axis=1)
    
    # Find gaps in rows (where sum is 0 or very low)
    # This indicates stacked content
    
    height = len(row_proj)
    has_content = row_proj > 0
    
    # Find continuous blocks of content
    blocks = []
    in_block = False
    start = 0
    
    for y in range(height):
        if has_content[y] and not in_block:
            in_block = True
            start = y
        elif not has_content[y] and in_block:
            in_block = False
            blocks.append((start, y))
            
    if in_block:
        blocks.append((start, height))
        
    print(f"Vertical Blocks (y_start, y_end): {blocks}")
    
    # If 2 blocks, likely Stacked (Icon / Text)
    if len(blocks) == 2:
        print("Detected STACKED layout.")
        
    # Check Horizontal projection
    col_proj = np.sum(alpha, axis=0)
    width = len(col_proj)
    has_content_x = col_proj > 0
    
    x_blocks = []
    in_block_x = False
    start_x = 0
    
    for x in range(width):
        if has_content_x[x] and not in_block_x:
            in_block_x = True
            start_x = x
        elif not has_content_x[x] and in_block_x:
            in_block_x = False
            x_blocks.append((start_x, x))
            
    if in_block_x:
        x_blocks.append((start_x, width))
        
    print(f"Horizontal Blocks (x_start, x_end): {x_blocks}")

if __name__ == "__main__":
    analyze_logo()
