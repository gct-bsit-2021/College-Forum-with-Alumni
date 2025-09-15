import html2canvas from "html2canvas"
import jsPDF from "jspdf"

export async function exportToPdf(elementId: string, fileName = "resume") {
    try {
        // Get the element that we want to convert to PDF
        const element = document.getElementById(elementId)
        if (!element) {
            throw new Error("Element not found")
        }

        // Create a canvas from the element
        const canvas = await html2canvas(element, {
            scale: 2, // Higher scale for better quality
            useCORS: true, // Enable CORS to load external images
            logging: false,
            backgroundColor: "#ffffff",
        })

        // Calculate dimensions to maintain aspect ratio
        const imgWidth = 210 // A4 width in mm (210mm)
        const pageHeight = 297 // A4 height in mm (297mm)
        const imgHeight = (canvas.height * imgWidth) / canvas.width

        // Create PDF document
        const pdf = new jsPDF("p", "mm", "a4")

        // If content fits on one page, just add it
        if (imgHeight <= pageHeight) {
            pdf.addImage(canvas.toDataURL("image/png"), "PNG", 0, 0, imgWidth, imgHeight)
        } else {
            // Content spans multiple pages - split it properly
            let yPosition = 0
            let remainingHeight = imgHeight

            while (remainingHeight > 0) {
                // Add the portion of the image that fits on this page
                const currentPageHeight = Math.min(pageHeight, remainingHeight)

                // Create a cropped version of the canvas for this page
                const pageCanvas = document.createElement('canvas')
                const pageCtx = pageCanvas.getContext('2d')

                if (pageCtx) {
                    // Calculate the source dimensions for cropping
                    const sourceY = (yPosition / imgHeight) * canvas.height
                    const sourceHeight = (currentPageHeight / imgHeight) * canvas.height

                    pageCanvas.width = canvas.width
                    pageCanvas.height = sourceHeight

                    // Draw the cropped portion
                    pageCtx.drawImage(
                        canvas,
                        0, sourceY, canvas.width, sourceHeight,
                        0, 0, canvas.width, sourceHeight
                    )

                    // Add this page to the PDF
                    if (yPosition > 0) {
                        pdf.addPage()
                    }

                    pdf.addImage(
                        pageCanvas.toDataURL("image/png"),
                        "PNG",
                        0, 0,
                        imgWidth,
                        currentPageHeight
                    )
                }

                yPosition += currentPageHeight
                remainingHeight -= currentPageHeight
            }
        }

        // Download the PDF
        pdf.save(`${fileName}.pdf`)
        return true
    } catch (error) {
        console.error("Error generating PDF:", error)
        return false
    }
}
