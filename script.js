
document.addEventListener('DOMContentLoaded', function() {
    const textInput = document.getElementById('textInput');
    const templateSelect = document.getElementById('templateSelect');
    const preview = document.getElementById('preview');
    const downloadPngBtn = document.getElementById('downloadPng');
    const downloadJpegBtn = document.getElementById('downloadJpeg');

    function updatePreview() {
        const template = JSON.parse(templateSelect.value);
        
        preview.style.backgroundImage = `url('${template.bg}')`;
        preview.style.color = template.color;
        preview.style.fontFamily = template.font;
        
        preview.textContent = textInput.value;
    }

    async function downloadImage(format) {
        try {
            const buttons = document.querySelectorAll('button');
            buttons.forEach(btn => btn.classList.add('loading'));
            
            let dataUrl;
            
            if (format === 'png') {
                dataUrl = await htmlToImage.toPng(preview);
            } else {
                dataUrl = await htmlToImage.toJpeg(preview);
            }

            const link = document.createElement('a');
            link.download = `моя-картинка.${format}`;
            link.href = dataUrl;
            link.click();
            
        } catch (error) {
            alert('Ошибка при создании изображения: ' + error.message);
        } finally {
            const buttons = document.querySelectorAll('button');
            buttons.forEach(btn => btn.classList.remove('loading'));
        }
    }

    

    textInput.addEventListener('input', updatePreview);
    templateSelect.addEventListener('change', updatePreview);
    downloadPngBtn.addEventListener('click', () => downloadImage('png'));
    downloadJpegBtn.addEventListener('click', () => downloadImage('jpeg'));

    updatePreview();
});