import html2canvas from 'html2canvas'
import jsPDF from 'jspdf'

export async function exportElementToPdf(elementId: string, fileName: string) {
  const element = document.getElementById(elementId)
  if (!element) return

  const canvas = await html2canvas(element, {
    backgroundColor: '#071017',
    scale: 2,
  })
  const image = canvas.toDataURL('image/png')
  const pdf = new jsPDF({
    orientation: canvas.width > canvas.height ? 'landscape' : 'portrait',
    unit: 'px',
    format: [canvas.width, canvas.height],
  })
  pdf.addImage(image, 'PNG', 0, 0, canvas.width, canvas.height)
  pdf.save(fileName)
}
