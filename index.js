// console.log("we are using jquery");
// // $('selector').action()
// $('p').click();
// $('p').click(function () {
//     console.log('you clicked on p')
//     $(this).hide();
// })

// console.log("we are using jquery");


    // $('selector').action()
    // $('p').click(); 


    // $('p').dblclick(function(){
    //     console.log('you double clicked  on p')
    //     $(this).hide();
    // })


    // $('p').mouseenter(function(){
    //     console.log("you entered")
    // })


//     $('p').mouseleave(function(){
//         console.log("you leaved" ,this);
//     },
// function(){
//     console.log("thanks for coming");
// })


// $('p').on(
//     {
//         click: function (){
//             console.log('thanks for clicking',this);
//         },
//         mouseleave: function(){
//             console.log('mouse leave')
//         }
//     }
// )



// $('#wiki').hide(1000,function(){
//     console.log("hidden")
// })
// //.....//
// $('#wiki').show(1000,function(){
//     console.log("show")
// })


// $('#but').click(function(){
//     $("#wiki").toggle(1000)
// })
//...//

// $('#but').click(function(){
//     $("#wiki").fadeOut(2000)
// })
//...//

// $('#wiki').slideToggle(1000);

$('#wiki').animate({
    opacity:0.3,
    height:"150px",
    width:"350px"

}, 2000)
