$(document).ready(function() {
    
    $('#addParagraphBtn').click(function() {
        const text = $('#newParagraph').val();
        if (text.trim() !== "") {
            $('#contentArea').append(`<p>${text}</p>`);
            $('#newParagraph').val(''); // Clear the input
        }
    });


    $('#clearContentBtn').click(function() {
        $('#contentArea').empty();
    });

    
    $('#toggleHighlightBtn').click(function() {
        $('#contentArea p').toggleClass('highlight');
    });
});