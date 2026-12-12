"""Write a page excerpt of a PDF with pypdf: only pages first..last and the objects they use.
No outline, annotations, metadata or document-level names are copied. Usage: excerpt.py in out first last"""
import sys
from pypdf import PdfReader, PdfWriter
from pypdf.generic import ArrayObject, ByteStringObject
sys.setrecursionlimit(100000)
src, out, first, last = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4])
writer = PdfWriter()
writer.append(PdfReader(src), pages=(first - 1, last), import_outline=False, excluded_fields=["/Annots", "/B"])
writer.metadata = None
fid = ByteStringObject(b"flie-excerpt-%d-%d" % (first, last))
writer._ID = ArrayObject([fid, fid])
with open(out, "wb") as f:
    writer.write(f)
