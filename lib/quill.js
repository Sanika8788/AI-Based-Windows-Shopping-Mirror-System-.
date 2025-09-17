quill = {
    load : function(){
        const quill = new Quill('#editor', {
            modules: {
              syntax: true,
              toolbar: '#toolbar-container',
            },
            placeholder: 'Compose an epic...',
            theme: 'snow',
          });
    },
    edit : function(id,title){
        $("#pnl-ck .title").html("update "+title);
        $("#pnl-ck").attr('ckid',id);
        $("#editor .ql-editor").html( $("#add_form #template #ip_"+id+" .html").html());
        $("#pnl-ck").show();
    },
    update :function(){
        did = $("#pnl-ck").attr('ckid');
        html = $("#editor .ql-editor").html();
        $("#add_form #template #ip_"+did+" .html").html(html);
        quill.close();
    },
    close : function(){
        $("#pnl-ck").hide();
    }
}