let siteName = document.getElementById("site-name");
let siteUrl = document.getElementById("site-url");
let bookmarkform = document.getElementById("bookmark-form");


bookmarkform.addEventListener("submit" , function(event){
      event.preventDefault();
      let siteNameValue = bookmarkform.saveName.value.trim();
      let siteUrlValue = bookmarkform.saveUrl.value.trim();
      
    mark = {
    name: siteNameValue,
    url: siteUrlValue,   
   }
   
  localStorage.setItem("marks", JSON.stringify(mark));
  alert("Đã lưu thành công!");


})