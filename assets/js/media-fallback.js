/* Media fallback: if an image or the video is not in assets/ yet, load it from the original CDN.
   Run download-media (bat / sh) to keep copies on your own hosting; then this file is no longer needed. */
(function () {
    var CDN = {
        "1200_5cdacc5da231c.jpg": "https://files.cdn-files-a.com/ready_uploads/media/14354/1200_5cdacc5da231c.jpg",
        "1200_6036859484811.jpg": "https://files.cdn-files-a.com/ready_uploads/media/8093954/1200_6036859484811.jpg",
        "1200_695aa423a9396.jpg": "https://files.cdn-files-a.com/admin/system_photos_stock/1200_695aa423a9396.jpg",
        "1200_695ae05aeeb91.jpg": "https://files.cdn-files-a.com/admin/system_photos_stock/1200_695ae05aeeb91.jpg",
        "1200_695ba27c37e81.jpg": "https://files.cdn-files-a.com/admin/system_photos_stock/1200_695ba27c37e81.jpg",
        "1200_695bacedcc8e3.jpg": "https://files.cdn-files-a.com/admin/system_photos_stock/1200_695bacedcc8e3.jpg",
        "1200_695cc2a3d522a.jpg": "https://files.cdn-files-a.com/admin/system_photos_stock/1200_695cc2a3d522a.jpg",
        "1200_695cd65498484.jpg": "https://files.cdn-files-a.com/admin/system_photos_stock/1200_695cd65498484.jpg",
        "1200_695d05ecb46ee.jpg": "https://files.cdn-files-a.com/admin/system_photos_stock/1200_695d05ecb46ee.jpg",
        "1200_695d075dc23a3.jpg": "https://files.cdn-files-a.com/admin/system_photos_stock/1200_695d075dc23a3.jpg",
        "1200_695d418643d1f.jpg": "https://files.cdn-files-a.com/admin/system_photos_stock/1200_695d418643d1f.jpg",
        "1200_695f6d4156c1f.jpg": "https://files.cdn-files-a.com/admin/system_photos_stock/1200_695f6d4156c1f.jpg",
        "1200_695fd9224054b.jpg": "https://files.cdn-files-a.com/admin/system_photos_stock/1200_695fd9224054b.jpg",
        "1200_69600bbeb727d.jpg": "https://files.cdn-files-a.com/admin/system_photos_stock/1200_69600bbeb727d.jpg",
        "1200_69603e6aa479b.jpg": "https://files.cdn-files-a.com/admin/system_photos_stock/1200_69603e6aa479b.jpg",
        "1200_696076719d42a.jpg": "https://files.cdn-files-a.com/admin/system_photos_stock/1200_696076719d42a.jpg",
        "1200_6960db07da356.jpg": "https://files.cdn-files-a.com/admin/system_photos_stock/1200_6960db07da356.jpg",
        "1200_696111ea225ba.jpg": "https://files.cdn-files-a.com/admin/system_photos_stock/1200_696111ea225ba.jpg",
        "1200_696231d34b994.jpg": "https://files.cdn-files-a.com/admin/system_photos_stock/1200_696231d34b994.jpg",
        "1200_6963e95531d17.jpg": "https://files.cdn-files-a.com/admin/system_photos_stock/1200_6963e95531d17.jpg",
        "1200_6963ee80d2511.jpg": "https://files.cdn-files-a.com/admin/system_photos_stock/1200_6963ee80d2511.jpg",
        "1200_69640f29269bf.jpg": "https://files.cdn-files-a.com/admin/system_photos_stock/1200_69640f29269bf.jpg",
        "1200_69658fcb089f1.jpg": "https://files.cdn-files-a.com/admin/system_photos_stock/1200_69658fcb089f1.jpg",
        "1200_69659a3e5df41.jpg": "https://files.cdn-files-a.com/admin/system_photos_stock/1200_69659a3e5df41.jpg",
        "1200_6966679f52f8c.jpg": "https://files.cdn-files-a.com/admin/system_photos_stock/1200_6966679f52f8c.jpg",
        "1200_6967481c4a5f5.jpg": "https://files.cdn-files-a.com/admin/system_photos_stock/1200_6967481c4a5f5.jpg",
        "1200_696e46f888613.jpg": "https://files.cdn-files-a.com/admin/system_photos_stock/1200_696e46f888613.jpg",
        "1200_696e71de79c30.jpg": "https://files.cdn-files-a.com/admin/system_photos_stock/1200_696e71de79c30.jpg",
        "1200_696e799d2d1e6.jpg": "https://files.cdn-files-a.com/admin/system_photos_stock/1200_696e799d2d1e6.jpg",
        "1200_696ef37d1b482.jpg": "https://files.cdn-files-a.com/admin/system_photos_stock/1200_696ef37d1b482.jpg",
        "1200_696f320a544fd.jpg": "https://files.cdn-files-a.com/admin/system_photos_stock/1200_696f320a544fd.jpg",
        "1200_696ff1b5d56e6.jpg": "https://files.cdn-files-a.com/admin/system_photos_stock/1200_696ff1b5d56e6.jpg",
        "1200_6970004e1dc36.jpg": "https://files.cdn-files-a.com/admin/system_photos_stock/1200_6970004e1dc36.jpg",
        "1200_697027704aa84.jpg": "https://files.cdn-files-a.com/admin/system_photos_stock/1200_697027704aa84.jpg",
        "1200_6973e67a15d19.jpg": "https://files.cdn-files-a.com/admin/system_photos_stock/1200_6973e67a15d19.jpg",
        "1200_6976dba0423d4.jpg": "https://files.cdn-files-a.com/admin/system_photos_stock/1200_6976dba0423d4.jpg",
        "1200_697793fe3d576.jpg": "https://files.cdn-files-a.com/admin/system_photos_stock/1200_697793fe3d576.jpg",
        "1200_6977dda46508c.jpg": "https://files.cdn-files-a.com/admin/system_photos_stock/1200_6977dda46508c.jpg",
        "1200_6978026d0e4c4.jpg": "https://files.cdn-files-a.com/admin/system_photos_stock/1200_6978026d0e4c4.jpg",
        "1200_697871e309920.jpg": "https://files.cdn-files-a.com/admin/system_photos_stock/1200_697871e309920.jpg",
        "1200_697a144f426c0.jpg": "https://files.cdn-files-a.com/admin/system_photos_stock/1200_697a144f426c0.jpg",
        "1200_6aef1d476413b.jpg": "https://files.cdn-files-a.com/admin/system_photos_stock/1200_6aef1d476413b.jpg",
        "1200_6af1640c1f094.jpg": "https://files.cdn-files-a.com/admin/system_photos_stock/1200_6af1640c1f094.jpg",
        "1200_6af42e7710bdb.jpg": "https://files.cdn-files-a.com/admin/system_photos_stock/1200_6af42e7710bdb.jpg",
        "1200_6b0cc483bbed2.jpg": "https://files.cdn-files-a.com/uploads/12615568/1200_6b0cc483bbed2.jpg",
        "800_6af4327e5bd0c.jpg": "https://files.cdn-files-a.com/uploads/12615568/800_6af4327e5bd0c.jpg",
        "normal_6b0cc4828e91c.mp4": "https://files.cdn-files-a.com/uploads/12615568/normal_6b0cc4828e91c.mp4",
    };
    function swap(el, attr) {
        var val = el.getAttribute(attr) || "";
        var file = val.split("/").pop();
        if (CDN[file] && val.indexOf("http") !== 0) {
            el.setAttribute(attr, CDN[file]);
            return true;
        }
        return false;
    }
    document.addEventListener(
        "error",
        function (e) {
            var el = e.target;
            if (el.tagName === "IMG") {
                swap(el, "src");
            } else if (el.tagName === "SOURCE" && swap(el, "src") && el.parentNode && el.parentNode.load) {
                el.parentNode.load();
            }
        },
        true,
    );
})();
