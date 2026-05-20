import React from 'react';

function AnalyticsComponent() {
  const analyticsCode = `
  <!-- Google tag (gtag.js) -->
  <script async src="https://www.googletagmanager.com/gtag/js?id=G-RFHRNKRED9"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
  
    gtag('config', 'G-RFHRNKRED9');
  </script>
  <script>
  (function(w,r){w._rwq=r;w[r]=w[r]||function(){(w[r].q=w[r].q||[]).push(arguments)}})(window,'rewardful');

  (function() {
    var el = document.createElement('script');
    el.setAttribute('src', 'https://r.wdfl.co/rw.js');
    el.setAttribute('data-rewardful', '2d40ef');
    document.body.appendChild(el);
  })();
</script>
  <!-- Meta Pixel Code -->
    <script>
    !function(f,b,e,v,n,t,s)
    {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
    n.callMethod.apply(n,arguments):n.queue.push(arguments)};
    if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
    n.queue=[];t=b.createElement(e);t.async=!0;
    t.src=v;s=b.getElementsByTagName(e)[0];
    s.parentNode.insertBefore(t,s)}(window, document,'script',
    'https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', ${process.env.NEXT_PUBLIC_FACEBOOK_PIXEL_ID});
    fbq('track', 'PageView');
    </script>
    <noscript><img height="1" width="1" style="display:none"
    src="https://www.facebook.com/tr?id=${process.env.NEXT_PUBLIC_FACEBOOK_PIXEL_ID}&ev=PageView&noscript=1"
    /></noscript>
  <!-- End Meta Pixel Code -->
  `;

  return (
    <div dangerouslySetInnerHTML={{ __html: analyticsCode }} />
  );
}

export default AnalyticsComponent;