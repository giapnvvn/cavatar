import React from 'react';

export function TrackClick() {
  const trackClickCode = `
  <!-- Trackdesk tracker begin -->
<script async src="//cdn.trackdesk.com/tracking.js"></script>
<script>
  (function(t,d,k){(t[k]=t[k]||[]).push(d);t[d]=t[d]||t[k].f||function(){(t[d].q=t[d].q||[]).push(arguments)}})(window,"trackdesk","TrackdeskObject");

  trackdesk("cavatario", "click");
</script>
<!-- Trackdesk tracker end -->
  `;

  return (
    <div dangerouslySetInnerHTML={{ __html: trackClickCode }} />
  );
} 

export function ConversionSale() {
  const conversionSaleCode = `
  <!-- Trackdesk tracker begin -->
  <script async src="//cdn.trackdesk.com/tracking.js"></script>
  <script>
    (function(t,d,k){(t[k]=t[k]||[]).push(d);t[d]=t[d]||t[k].f||function(){(t[d].q=t[d].q||[]).push(arguments)}})(window,"trackdesk","TrackdeskObject");
  
    trackdesk("cavatario", "conversion", {
      "conversionType": "sale",
      "amount": {
        "value": "10"
      }
    });
  </script>
  <!-- Trackdesk tracker end -->
  `
  return (
    <div dangerouslySetInnerHTML={{ __html: conversionSaleCode }} />
  );
}
