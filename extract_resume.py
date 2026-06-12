from pathlib import Path
from PyPDF2 import PdfReader
p=Path(r'c:/Users/DharunMahendran/Downloads/dharanisri_professional_portfolio/DharanisriK-resume (3).pdf')
out=Path('resume_text_extracted.txt')
text=''
reader=PdfReader(str(p))
for pg in reader.pages:
    t=pg.extract_text()
    if t:
        text+=t+'\n\n'
out.write_text(text,encoding='utf-8')
print('WROTE',out)