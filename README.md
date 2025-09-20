This is a simple chrome extension for data exfil. It is designed for http://testphp.vulnweb.com/login.php but can be editted to make it work with other websites

# How to use
- Clone this repo
- Make necessary changes on the code such as website to exfil and js stuff if necessary.
- Go to chrome://extensions/ and enable developer mode, select "Load unpacked" and choose the folder of the repo
- Go to http://testphp.vulnweb.com/login.php and write stuff and press login
- Observe exfil endpoint

# How to defend
You can follow the guideline here https://www.ripplesuicideprevention.com/resources/google-chrome, except force add extension, you can whitelist certain extensions. Also you can disable dev mode as well.