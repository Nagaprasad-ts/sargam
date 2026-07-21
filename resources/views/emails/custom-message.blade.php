<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{{ $mailSubject }}</title>
    <!--[if !mso]><!-->
    <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700;900&family=Raleway:wght@400;500;600&display=swap" rel="stylesheet">
    <!--<![endif]-->
</head>
<body style="margin:0;padding:0;background:#08060F;font-family:'Raleway',Arial,sans-serif;">

<table width="100%" cellpadding="0" cellspacing="0" style="background:#08060F;">
<tr>
    <td align="center" style="padding:32px 16px;">
        <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;">

            <tr>
                <td style="background:#0d0b14;border:1px solid rgba(255,140,0,0.25);border-bottom:none;border-radius:20px 20px 0 0;overflow:hidden;padding:32px 40px;text-align:center;">
                    <div style="height:3px;margin:-32px -40px 24px;background:linear-gradient(90deg,#FF8C00,#FFD700,#E91E8C,#FF8C00);"></div>
                    <p style="margin:0;font-family:'Cinzel',Georgia,serif;font-size:34px;letter-spacing:7px;color:#FFD700;font-weight:900;text-transform:uppercase;">SARGAM</p>
                    <p style="margin:6px 0 0;font-family:'Cinzel',Georgia,serif;font-size:11px;letter-spacing:4px;color:rgba(255,248,231,0.5);text-transform:uppercase;">2026</p>
                </td>
            </tr>

            <tr>
                <td style="background:#0d0b14;border-left:1px solid rgba(255,140,0,0.25);border-right:1px solid rgba(255,140,0,0.25);padding:32px 36px;color:rgba(255,248,231,0.85);font-size:15px;line-height:1.7;">
                    {!! $bodyHtml !!}
                </td>
            </tr>

            <tr>
                <td style="background:#0d0b14;border:1px solid rgba(255,140,0,0.25);border-top:none;border-radius:0 0 20px 20px;overflow:hidden;">
                    <div style="height:2px;background:linear-gradient(90deg,#FF8C00,#FFD700,#E91E8C,#FF8C00);"></div>
                    <div style="padding:24px 40px;text-align:center;">
                        <p style="margin:0 0 4px;font-size:12px;color:rgba(255,248,231,0.4);">Questions? Reach us at</p>
                        <p style="margin:0;font-size:13px;color:#FFD700;">sargamfest@newhorizonindia.edu</p>
                    </div>
                </td>
            </tr>

        </table>
    </td>
</tr>
</table>

</body>
</html>
