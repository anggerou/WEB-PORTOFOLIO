import os
import sys
import threading
import pythoncom
from tkinter import filedialog, messagebox
import customtkinter as ctk
from PIL import Image
import pillow_heif
from pdf2docx import Converter
import fitz  # PyMuPDF
import img2pdf
from docx2pdf import convert as docx_to_pdf
import svglib.svglib as svglib
from reportlab.graphics import renderPM

import base64
import pytesseract
from docx import Document

# Register HEIF and AVIF for Pillow
# register_heif_opener() registers both HEIF and AVIF in modern pillow-heif
pillow_heif.register_heif_opener()

ctk.set_appearance_mode("Dark")
ctk.set_default_color_theme("blue")

class UniversalConverter(ctk.CTk):
    def __init__(self):
        super().__init__()

        self.title("Universal File Converter")
        self.geometry("900x600")

        # Layout Grid
        self.grid_columnconfigure(1, weight=1)
        self.grid_rowconfigure(0, weight=1)

        # Sidebar
        self.sidebar_frame = ctk.CTkFrame(self, width=200, corner_radius=0)
        self.sidebar_frame.grid(row=0, column=0, sticky="nsew")
        self.sidebar_frame.grid_rowconfigure(4, weight=1)

        self.logo_label = ctk.CTkLabel(self.sidebar_frame, text="CONVERTER", font=ctk.CTkFont(size=20, weight="bold"))
        self.logo_label.grid(row=0, column=0, padx=20, pady=(20, 10))

        self.image_btn = ctk.CTkButton(self.sidebar_frame, text="Image Converter", command=lambda: self.show_page("Image"))
        self.image_btn.grid(row=1, column=0, padx=20, pady=10)

        self.doc_btn = ctk.CTkButton(self.sidebar_frame, text="PDF & Document", command=lambda: self.show_page("Document"))
        self.doc_btn.grid(row=2, column=0, padx=20, pady=10)

        self.appearance_label = ctk.CTkLabel(self.sidebar_frame, text="Appearance Mode:", anchor="w")
        self.appearance_label.grid(row=5, column=0, padx=20, pady=(10, 0))
        self.appearance_optionemenu = ctk.CTkOptionMenu(self.sidebar_frame, values=["Light", "Dark", "System"],
                                                        command=self.change_appearance_mode_event)
        self.appearance_optionemenu.grid(row=6, column=0, padx=20, pady=(10, 20))
        self.appearance_optionemenu.set("Dark")

        # Main Page Container
        self.main_frame = ctk.CTkFrame(self, corner_radius=15)
        self.main_frame.grid(row=0, column=1, padx=20, pady=20, sticky="nsew")
        self.main_frame.grid_columnconfigure(0, weight=1)
        self.main_frame.grid_rowconfigure(1, weight=1)

        self.title_label = ctk.CTkLabel(self.main_frame, text="Image Converter", font=ctk.CTkFont(size=24, weight="bold"))
        self.title_label.grid(row=0, column=0, padx=20, pady=(20, 10))

        # Selection Area
        self.scrollable_frame = ctk.CTkScrollableFrame(self.main_frame, label_text="Select Conversion Type")
        self.scrollable_frame.grid(row=1, column=0, padx=20, pady=10, sticky="nsew")
        self.scrollable_frame.grid_columnconfigure((0, 1), weight=1)

        # Footer Area
        self.footer_frame = ctk.CTkFrame(self.main_frame, fg_color="transparent")
        self.footer_frame.grid(row=2, column=0, padx=20, pady=(0, 20), sticky="ew")
        self.footer_frame.grid_columnconfigure(0, weight=1)

        self.status_label = ctk.CTkLabel(self.footer_frame, text="Ready", font=ctk.CTkFont(size=12))
        self.status_label.grid(row=0, column=0, padx=20, pady=5)

        self.progress_bar = ctk.CTkProgressBar(self.footer_frame)
        self.progress_bar.grid(row=1, column=0, padx=20, pady=5, sticky="ew")
        self.progress_bar.set(0)

        self.select_file_btn = ctk.CTkButton(self.footer_frame, text="Select Files & Convert", 
                                             command=self.start_conversion_thread, state="disabled")
        self.select_file_btn.grid(row=2, column=0, padx=20, pady=10)

        # Data
        self.current_mode = "Image"
        self.selected_conversion = ("", "", "")
        self.conversions = {
            "Image": [
                ("Image Converter", ".*", ".jpg"),
                ("WEBP to PNG", ".webp", ".png"),
                ("JFIF to PNG", ".jfif", ".png"),
                ("PNG to SVG", ".png", ".svg"),
                ("HEIC to JPG", ".heic", ".jpg"),
                ("HEIC to PNG", ".heic", ".png"),
                ("WEBP to JPG", ".webp", ".jpg"),
                ("TIFF to JPG", ".tiff", ".jpg"),
                ("TIF to JPG", ".tif", ".jpg"),
                ("SVG Converter", ".svg", ".png"),
                ("JPG to PNG", ".jpg", ".png"),
                ("JPG to SVG", ".jpg", ".svg"),
                ("JPG to WebP", ".jpg", ".webp"),
                ("JPG to Word (OCR)", ".jpg", ".docx"),
                ("JPG to ICO", ".jpg", ".ico"),
                ("JPG to GIF", ".jpg", ".gif"),
                ("JPG to EPS", ".jpg", ".eps"),
                ("JPG to TIFF", ".jpg", ".tiff"),
                ("JPG to BMP", ".jpg", ".bmp"),
                ("PNG to JPG", ".png", ".jpg"),
                ("PNG to WebP", ".png", ".webp"),
                ("PNG to ICO", ".png", ".ico"),
                ("PNG to GIF", ".png", ".gif"),
                ("PNG to TIFF", ".png", ".tiff"),
                ("PNG to BMP", ".png", ".bmp"),
                ("PNG to HEIC", ".png", ".heic"),
                ("PNG to EPS", ".png", ".eps"),
                ("PNG to AVIF", ".png", ".avif"),
            ],
            "Document": [
                ("PDF Converter", ".pdf", ".docx"),
                ("Document Converter", ".docx", ".pdf"),
                ("Ebook Converter", ".epub", ".pdf"),
                ("PDF to Word", ".pdf", ".docx"),
                ("PDF to JPG", ".pdf", ".jpg"),
                ("PDF to EPUB", ".pdf", ".epub"),
                ("EPUB to PDF", ".epub", ".pdf"),
                ("HEIC to PDF", ".heic", ".pdf"),
                ("DOCX to PDF", ".docx", ".pdf"),
                ("JPG to PDF", ".jpg", ".pdf"),
                ("PNG to PDF", ".png", ".pdf"),
            ]
        }
        
        self.conversion_btns = []
        self.show_page("Image")
        self.auto_detect_files()

    def auto_detect_files(self):
        """Automatically detect supported files in the current folder and select the mode."""
        current_dir = os.path.dirname(os.path.abspath(__file__))
        files = os.listdir(current_dir)
        
        # Priority map: extension -> (mode, conversion_name)
        ext_map = {}
        for mode, options in self.conversions.items():
            for name, ext_in, ext_out in options:
                if ext_in != ".*":
                    ext_map[ext_in.lower()] = (mode, name)

        if ".tiff" in ext_map:
            ext_map[".tif"] = ext_map[".tiff"]
        
        found_mode = None
        found_name = None
        
        for f in files:
            ext = os.path.splitext(f)[1].lower()
            if ext in ext_map:
                found_mode, found_name = ext_map[ext]
                break
        
        if found_mode:
            self.show_page(found_mode)
            # Find and select the radio button
            for btn in self.conversion_btns:
                if btn.cget("text") == found_name:
                    btn.select()
                    # Trigger the selection logic (set_conversion)
                    for item_name, ei, eo in self.conversions[found_mode]:
                        if item_name == found_name:
                            self.set_conversion(item_name, ei, eo)
                            break
                    break

    def show_page(self, mode):
        self.current_mode = mode
        self.title_label.configure(text=f"{mode} Converter")
        
        # Clear existing buttons
        for btn in self.conversion_btns:
            btn.destroy()
        self.conversion_btns = []

        # Add buttons for current mode
        for i, (name, ext_in, ext_out) in enumerate(self.conversions[mode]):
            btn = ctk.CTkRadioButton(self.scrollable_frame, text=name, 
                                     command=lambda n=name, ei=ext_in, eo=ext_out: self.set_conversion(n, ei, eo))
            btn.grid(row=i // 2, column=i % 2, padx=20, pady=10, sticky="w")
            self.conversion_btns.append(btn)
        
        # Don't reset selected_conversion here if it was set by auto_detect
        if self.selected_conversion == ("", "", ""):
            self.select_file_btn.configure(state="disabled")
            self.status_label.configure(text="Select a conversion type above")

    def set_conversion(self, name, ext_in, ext_out):
        self.selected_conversion = (name, ext_in, ext_out)
        self.select_file_btn.configure(state="normal", text=f"Convert all {ext_in} in this folder")
        self.status_label.configure(text=f"Selected: {name}")

    def change_appearance_mode_event(self, new_appearance_mode: str):
        ctk.set_appearance_mode(new_appearance_mode)

    def start_conversion_thread(self):
        # Instead of askopenfilenames, we look at the current folder
        current_dir = os.path.dirname(os.path.abspath(__file__))
        name, ext_in, ext_out = self.selected_conversion
        
        # Custom logic for TIFF/TIF to catch both
        if ext_in.lower() == ".tiff" or ext_in.lower() == ".tif":
            files = [os.path.join(current_dir, f) for f in os.listdir(current_dir) 
                     if f.lower().endswith(".tiff") or f.lower().endswith(".tif")]
        else:
            files = [os.path.join(current_dir, f) for f in os.listdir(current_dir) 
                     if f.lower().endswith(ext_in.lower())]
        
        if not files:
            messagebox.showwarning("No Files", f"No {ext_in} files found in this folder.")
            return
        
        if not messagebox.askyesno("Confirm", f"Found {len(files)} files ({ext_in}). Start converting to {ext_out}?"):
            return
            
        threading.Thread(target=self.process_files, args=(files,), daemon=True).start()

    def process_files(self, files):
        pythoncom.CoInitialize()
        try:
            self._process_files_internal(files)
        finally:
            pythoncom.CoUninitialize()

    def _process_files_internal(self, files):
        name, ext_in, ext_out = self.selected_conversion
        total = len(files)
        success = 0
        
        self.select_file_btn.configure(state="disabled")
        
        for i, file_path in enumerate(files):
            try:
                self.status_label.configure(text=f"Converting ({i+1}/{total}): {os.path.basename(file_path)}")
                self.progress_bar.set((i) / total)
                
                # Setup HASIL directory
                file_dir = os.path.dirname(file_path)
                file_name_no_ext = os.path.splitext(os.path.basename(file_path))[0]
                hasil_dir = os.path.join(file_dir, "HASIL")
                os.makedirs(hasil_dir, exist_ok=True)
                
                output_path = os.path.join(hasil_dir, file_name_no_ext + ext_out)
                
                # Image conversions
                if any(x in name for x in ["WEBP", "JFIF", "HEIC", "TIFF", "Image Converter", "JPG to", "PNG to"]) and "SVG" not in name and "PDF" not in name and "Word" not in name:
                    img = Image.open(file_path)
                    if ext_out.lower() in [".jpg", ".jpeg"]:
                        img = img.convert("RGB")
                    elif ext_out.lower() == ".ico":
                        img.save(output_path, format='ICO', sizes=[(256, 256)])
                        success += 1
                        continue
                    img.save(output_path)
                
                elif name == "JPG to SVG" or name == "PNG to SVG":
                    img = Image.open(file_path)
                    w, h = img.size
                    mime_type = "image/jpeg" if name == "JPG to SVG" else "image/png"
                    with open(file_path, "rb") as image_file:
                        encoded_string = base64.b64encode(image_file.read()).decode('utf-8')
                    
                    with open(output_path, "w") as f:
                        f.write(f'<?xml version="1.0" encoding="UTF-8" standalone="no"?>\n')
                        f.write(f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}">\n')
                        f.write(f'  <image href="data:{mime_type};base64,{encoded_string}" width="{w}" height="{h}"/>\n')
                        f.write('</svg>')

                elif name == "JPG to Word (OCR)":
                    tesseract_path = r'C:\Program Files\Tesseract-OCR\tesseract.exe'
                    if os.path.exists(tesseract_path):
                        pytesseract.pytesseract.tesseract_cmd = tesseract_path
                    try:
                        text = pytesseract.image_to_string(Image.open(file_path))
                        doc = Document()
                        doc.add_paragraph(text)
                        doc.save(output_path)
                    except Exception as ocr_err:
                        self.status_label.configure(text="OCR Error: Install Tesseract-OCR")
                        raise ocr_err

                elif name == "SVG to PNG":
                    drawing = svglib.svg2rlg(file_path)
                    renderPM.drawToFile(drawing, output_path, fmt="PNG")

                # Document conversions based on Name OR Extension mapping
                elif name == "PDF to Word" or (ext_in == ".pdf" and ext_out == ".docx"):
                    cv = Converter(file_path)
                    cv.convert(output_path, start=0, end=None)
                    cv.close()

                elif name == "PDF to JPG" or (ext_in == ".pdf" and ext_out == ".jpg"):
                    doc = fitz.open(file_path)
                    for page_num in range(len(doc)):
                        page = doc.load_page(page_num)
                        pix = page.get_pixmap()
                        if len(doc) > 1:
                            output_page = f"{os.path.splitext(output_path)[0]}_page_{page_num+1}.jpg"
                        else:
                            output_page = output_path
                        pix.save(output_page)
                    doc.close()

                elif name == "PDF to EPUB" or name == "EPUB to PDF":
                    self.status_label.configure(text="EPUB conversion requires Pandoc.")
                    raise Exception("Pandoc not found. Please install Pandoc to use EPUB conversion.")

                elif name == "DOCX to PDF" or (ext_in == ".docx" and ext_out == ".pdf"):
                    docx_to_pdf(file_path, output_path)

                elif name == "JPG to PDF" or name == "HEIC to PDF" or name == "PNG to PDF" or (ext_in in [".jpg", ".jpeg", ".heic", ".png"] and ext_out == ".pdf"):
                    if ext_in.lower() in [".heic", ".png"]:
                        img = Image.open(file_path).convert("RGB")
                        temp_path = f"temp_{ext_in[1:]}_to_pdf.jpg"
                        img.save(temp_path)
                        with open(output_path, "wb") as f:
                            f.write(img2pdf.convert(temp_path))
                        os.remove(temp_path)
                    else:
                        with open(output_path, "wb") as f:
                            f.write(img2pdf.convert(file_path))
                
                else:
                    # Fallback for simple image conversion if nothing else matches but it's an image
                    try:
                        img = Image.open(file_path)
                        if ext_out.lower() in [".jpg", ".jpeg"]:
                            img = img.convert("RGB")
                        img.save(output_path)
                    except:
                        raise Exception(f"No converter found for {name} ({ext_in} to {ext_out})")

                success += 1
            except Exception as e:
                print(f"Error converting {file_path}: {e}")
                self.status_label.configure(text=f"Error: {str(e)[:50]}...")
            
        self.progress_bar.set(1)
        self.status_label.configure(text=f"Finished! Successfully converted {success}/{total} files.")
        self.select_file_btn.configure(state="normal")
        messagebox.showinfo("Done", f"Converted {success} of {total} files successfully.")

if __name__ == "__main__":
    app = UniversalConverter()
    app.mainloop()
