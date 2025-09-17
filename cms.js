cms ={
    load_menu : function(parrent){
        // console.log(parrent);
        callrest("ledger.php", "parrent="+parrent, 'vgrp', 'GET', false, function(response){
            $.each(response, function(i,ledger){
                // console.log(ledger.name);
            });
            cms.load_page(52);
        });
    },
    load_page : function(parrent){
        html = ``;
        callrest("ledger.php", "parrent="+parrent+"&heads=[3,4,7,53,27,55,42]", 'vgrp', 'GET', false, function(response){
            console.log(response);
            articles = {};
            $.each(response, function(i,ledger){
                $.each(ledger.heads, function(i,head){
                    if(head.head_idhead == 42) articles[head.text] = ledger;
                });
            });
            
            console.log(articles);
            $.each(articles, function(i,ledger){
                html += cms.display_articles(ledger);
            });
        });
        $("#landing_page #content").html(html);

        var mySwiper = new Swiper('.swiper-container', {
            loop: true,
            pagination: {
                el: '.swiper-pagination' ,
                clickable: true
            },
            paginationClickable: true,
            navigation: {
                nextEl: '.swiper-button-next',
                prevEl: '.swiper-button-prev'
            }
        });

    },
    load_sub_page : function(parrent){
        html = ``;
        callrest("ledger.php", "parrent="+parrent+"&heads=[3,4,7,53,27,55]", 'vgrp', 'GET', false, function(response){
            $.each(response, function(i,ledger){
                html += cms.display_articles(ledger);
            });
            // console.log("load_sub_page");
        }); 
        return html;       
    },
    display_articles : function(article){
        heads = {};
        $.each(article.heads, function(i,head){
            heads[head.head_idhead] = head;
        });
        console.log(heads[55]);
        if(heads[55].option == 181){
            template_html = level.load_all_html();
        }else
        if(heads[55].option == 184){
            template_html = equipment.load_all_html();
        }else
        if(heads[55].option == 183){
            template_html = clan.load_all_html();
        }else{  
            template_html = cms.get_template(heads[55].option);
            $.each(heads,function(i, head){
                template_html = template_html.replaceAll("{{"+i+"}}", head.text);
            });
            template_html = template_html.replaceAll("{{child_article}}", cms.load_sub_page(article.idledger));
        }
        return template_html;
    },
    get_template(style){
        if(style == 180){ 
            template = `<div id="hero_page" class="row page min-vh-100 pt-5 page">
    <div class="col-12 col-md-7 col-lg-6 align-self-start" style="z-index: +1;"><img class="w-75" src="`+doc_root+`pencil_boy.svg" /></div>
    <div class="col-12 col-md-5 col-lg-4 offset-lg-1 text-center align-self-center" style="font-size: smaller;z-index: +1;">
        <h4 class="text-primary">{{4}}</h4>
        <p class="fw-semibold">{{27}}</p>
        <div class="row">
            <div class="col-12 col-lg-12 text-center align-self-center mt-4"><button class="btn btn-primary w-50" type="button" onclick="navigation.goto(&#39;mission_vission_page&#39;);">Get Started<br /></button></div>
            <div class="col-12 col-lg-12 text-center align-self-center"><img src="`+doc_root+`4dots.png" /></div>
        </div>
    </div>
    <div class="col-12 col-lg-12 text-center align-self-end p-0"><img class="w-100 ft-img" src="`+doc_root+`Subtract.svg" /></div>
</div>`;
        }else
        if(style == 118){ 
            template = `<div id="mission_vission_page" class="row min-vh-100 page" style="/*display: none;*/">
    <div class="col-12 col-lg-12 text-center align-self-start p-0"><img class="w-100 hd-img" src="`+doc_root+`subtract_reverse.svg" /></div>
    <div class="col-12 col-md-12 col-lg-12 offset-lg-0 text-center align-self-center p-0">
        <h3 class="text-primary">{{4}}</h3>
    </div>
    <div class="col-12 col-md-12 col-lg-12 text-center align-self-end">
        <div class="row">
            <div class="col-5 col-md-6 col-lg-4 offset-md-1 offset-lg-1 text-center mt-5">
                {{child_article}}
                
            </div>
            <div class="col-7 col-md-3 col-lg-2 offset-md-1 offset-lg-3 text-center align-self-end p-0"><img class="w-100" src="`+server+`/{{7}}" /></div>
        </div>
    </div>
</div>`;
        }else
        if(style == 186){ 
            template = `<div class="row">
                    <div class="col-12 col-lg-12 text-start align-self-center" style="font-size: smaller;">
                        <h6 class="fw-bold text-primary">{{4}}</h6>
                    </div>
                    <div class="col-10 col-lg-10 offset-1 text-start align-self-center p-0">
                        <p class="fw-semibold text-start">{{27}}</p>
                    </div>
                </div>`;
        }else
        if(style == 185){ 
            template = `<div class="row min-vh-100 page">
    <div class="col-12 col-lg-12 align-self-start p-0"><img class="w-100 hd-img" src="`+doc_root+`subtract_reverse.svg" /></div>
    <div class="col-12 col-lg-10 offset-lg-1 align-self-center" style="z-index: +1;">
    {{child_article}}
    </div>
    <div class="col-12 col-lg-12 align-self-end p-0"><img class="w-100 ft-img" src="`+doc_root+`Subtract.svg" /></div>
</div>`;
        }else
        if(style == 188){ 
            template = `<div class="row m-0 py-5">
            <div class="col-2 col-lg-1 p-0 mt-2"><img class="w-100" src="`+server+`/{{7}}" /></div>
            <div class="col-10 col-lg-7 align-self-center">
                <h6 class="text-primary">{{4}}</h6>
                <small style="font-size: small;">{{27}}</small>
            </div>
        </div>`;
        }else
        if(style == 189){ 
            template = `<div class="row m-0 py-5">
            <div class="col-10 col-lg-7 offset-lg-4 text-end align-self-center">
                <h6 class="text-primary">{{4}}</h6>
                <small style="font-size: small;">{{27}}</small>
            </div>
            <div class="col-2 col-lg-1 offset-lg-0 align-self-center p-0"><img class="w-100" src="`+server+`/{{7}}" /></div>
        </div>`;
        }else
        if(style == 182){ 
            template = `<div id="franchise" class="row" style="/*display: none;*/">
    <div class="col-12 col-md-12 col-lg-12">
        <div class="row min-vh-100 page" style="background-color: #82CCBB;">
            <div class="col-12 col-md-5 col-lg-4 offset-md-7 offset-lg-8 p-0 position-absolute" style="z-index: 11;"><img class="w-100" src="`+doc_root+`Yellow_Curve.svg" /></div>
            <div class="col-8 col-md-4 col-lg-3 offset-md-2 offset-lg-3 text-center align-self-start" style="z-index: 11;"><img class="w-100" src="`+doc_root+`become_franchise.png" /></div>
            <div class="col-10 col-md-7 col-lg-7 offset-0 align-self-start px-0" style="z-index: 11;"><img class="w-100 img-w-75" src="`+server+`/{{7}}" /></div>
            <div class="col-12 col-md-5 col-lg-4" style="z-index: 11;">
                <div class="row m-0">
                    <div class="col-12 text-center align-self-center mb-5 pb-5">
                        <h4 class="text-primary">{{4}}</h4>
                        <small class="text-end" style="font-size: small;">{{27}}</small>
                    </div>
                </div><button class="btn btn-primary w-100" type="button" onclick="franchise.open_form();">Become A Franchise</button>
            </div>
            <div class="col-12 col-lg-7 offset-lg-5 align-self-end p-0 position-absolute" style="z-index: 10;"><img class="w-100" src="`+doc_root+`aero_guy 1.png" /></div>
        </div>
    </div>
</div>`;
        }else
        if(style == 183){ 
            template = `<div id="contact-us-page" class="row min-vh-100 page" style="/*display: none;*/">
    <div class="col-12 col-lg-12 align-self-start p-0"><img class="w-100 hd-img" src="`+doc_root+`subtract_reverse.svg" /></div>
    <div class="col-12 col-md-12 col-lg-12 align-self-center" style="z-index: +1;">
        <div class="row">
            <div class="col-12 col-md-6 col-lg-4">
                <div class="card border-0 shadow-sm mt-2 rounded-4">
                    <div class="card-body p-2">
                        <div class="row m-0">
                            <div class="col-2 col-lg-2 align-self-start p-0 mt-2"><img class="w-100" src="`+doc_root+`robot_hand.png" /></div>
                            <div class="col-10 align-self-center pe-0">
                                <h6 class="text-primary">Katraj<br /></h6>
                                <p class="mb-3 fnt-small">Shop No. F-17, 1st Floor Destination Centre 1 Nanded City, Pune - 68<br /></p>
                                <div class="text-end"><button class="btn btn-secondary btn-sm px-4 me-2" type="button"><i class="icon ion-android-call me-2"></i>Call</button><button class="btn btn-secondary btn-sm px-4" type="button"><i class="icon ion-navigate me-2"></i>Navigate</button></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="col-12 col-md-6 col-lg-4">
                <div class="card border-0 shadow-sm mt-2 rounded-4">
                    <div class="card-body p-2">
                        <div class="row m-0">
                            <div class="col-10 text-end align-self-center ps-0">
                                <h6 class="text-primary">Kothrud<br /></h6>
                                <p class="fnt-small">Shop No. F-17, 1st Floor Destination Centre 1 Nanded City, Pune - 68<br /></p>
                                <div class="text-start"><button class="btn btn-secondary btn-sm px-4 me-2" type="button"><i class="icon ion-android-call me-2"></i>Call</button><button class="btn btn-secondary btn-sm px-4" type="button"><i class="icon ion-navigate me-2"></i>Navigate</button></div>
                            </div>
                            <div class="col-2 align-self-start p-0 mt-2"><img class="w-100" src="`+doc_root+`robot_hand.png" /></div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="col-12 col-md-6 col-lg-4">
                <div class="card border-0 shadow-sm mt-2 rounded-4">
                    <div class="card-body p-2">
                        <div class="row m-0">
                            <div class="col-2 align-self-start p-0 mt-2"><img class="w-100" src="`+doc_root+`robot_hand.png" /></div>
                            <div class="col-10 align-self-center pe-0">
                                <h6 class="text-primary">Aundh<br /></h6>
                                <p class="fnt-small">Shop No. F-17, 1st Floor Destination Centre 1 Nanded City, Pune - 68<br /></p>
                                <div class="text-end"><button class="btn btn-secondary btn-sm px-4 me-2" type="button"><i class="icon ion-android-call me-2"></i>Call</button><button class="btn btn-secondary btn-sm px-4" type="button"><i class="icon ion-navigate me-2"></i>Navigate</button></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <div class="col-12 col-lg-12 align-self-end p-0">
        <div class="row m-0">
            <div class="col-lg-6 offset-lg-3">
                <div class="card border-0 shadow-none rounded-4" style="margin-bottom: -20px;background-color: rgba(255,255,255,0);">
                    <div class="card-body p-2">
                        <div class="row m-0">
                            <div class="col-10 col-lg-10 offset-lg-0 text-end align-self-center ps-0">
                                <h6 class="text-primary">HO<br /></h6>
                                <p class="fnt-small">Shop No. F-17, 1st Floor Destination Centre 1 Nanded City, Pune - 68<br /></p>
                                <div class="text-center"><button class="btn btn-primary btn-sm px-4 me-2" type="button"><i class="icon ion-android-call me-2"></i>Call</button><button class="btn btn-primary btn-sm px-4" type="button"><i class="icon ion-navigate me-2"></i>Navigate</button></div>
                            </div>
                            <div class="col-2 col-lg-2 align-self-start p-0"><img class="w-100" src="`+doc_root+`robot.png" /></div>
                        </div>
                    </div>
                </div>
            </div>
        </div><img class="w-100 ft-img" src="`+doc_root+`Subtract.svg" />
    </div>
</div>`;
        }
        return template;
    }
}