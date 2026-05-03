import zipfile
import os

def create_shopify_zip(source_dir, output_filename):
    with zipfile.ZipFile(output_filename, 'w', zipfile.ZIP_DEFLATED) as zipf:
        for root, dirs, files in os.walk(source_dir):
            for file in files:
                file_path = os.path.join(root, file)
                # Calculate path within the zip archive
                arcname = os.path.relpath(file_path, source_dir)
                # Ensure forward slashes for cross-platform compatibility (required by Shopify)
                arcname = arcname.replace(os.sep, '/')
                zipf.write(file_path, arcname)

if __name__ == "__main__":
    source_directory = "shopify-theme"
    output_zip = "fantastic-nutrition-shopify-theme.zip"
    
    print(f"Creating {output_zip} from {source_directory}...")
    create_shopify_zip(source_directory, output_zip)
    print("Done!")
