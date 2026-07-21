<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Bulk Registration Confirmed — SARGAM 2026</title>
    <!--[if !mso]><!-->
    <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700;900&family=Raleway:wght@400;500;600&display=swap" rel="stylesheet">
    <!--<![endif]-->
</head>
<body style="margin:0;padding:0;background:#08060F;font-family:'Raleway',Arial,sans-serif;">

<table width="100%" cellpadding="0" cellspacing="0" style="background:#08060F;">
<tr>
    <td align="center" style="padding:32px 16px;">

        <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;">

            {{-- ── HEADER ── --}}
            <tr>
                <td style="background:#0d0b14;border:1px solid rgba(255,140,0,0.25);border-bottom:none;border-radius:20px 20px 0 0;overflow:hidden;padding:32px 40px 24px;text-align:center;">
                    <div style="height:3px;margin:-32px -40px 24px;background:linear-gradient(90deg,#FF8C00,#FFD700,#E91E8C,#FF8C00);"></div>

                    <p style="margin:0;font-family:'Cinzel',Georgia,serif;font-size:44px;letter-spacing:9px;color:#FFD700;font-weight:900;text-transform:uppercase;line-height:1;">SARGAM</p>
                    <p style="margin:8px 0 20px;font-family:'Cinzel',Georgia,serif;font-size:12px;letter-spacing:5px;color:rgba(255,248,231,0.55);text-transform:uppercase;">2026 &nbsp;·&nbsp; NHCE Bengaluru</p>

                    <div style="display:inline-block;background:rgba(255,140,0,0.08);border:1px solid rgba(255,140,0,0.35);border-radius:50px;padding:12px 32px;">
                        <p style="margin:0;font-family:'Cinzel',Georgia,serif;font-size:11px;letter-spacing:4px;color:#FF8C00;text-transform:uppercase;">✦ &nbsp; Bulk Registration Confirmed &nbsp; ✦</p>
                    </div>
                </td>
            </tr>

            {{-- ── COLLEGE DETAILS ── --}}
            <tr>
                <td style="background:#0d0b14;border-left:1px solid rgba(255,140,0,0.25);border-right:1px solid rgba(255,140,0,0.25);padding:20px 24px 0;">
                    <table width="100%" cellpadding="0" cellspacing="0" style="background:rgba(255,248,231,0.02);border:1px solid rgba(255,140,0,0.2);border-radius:16px;overflow:hidden;">
                        <tr>
                            <td>
                                <div style="background:rgba(255,140,0,0.06);border-bottom:1px solid rgba(255,140,0,0.2);padding:14px 28px;">
                                    <p style="margin:0;font-family:'Cinzel',Georgia,serif;font-size:10px;letter-spacing:4px;color:#FF8C00;text-transform:uppercase;">College Details</p>
                                </div>
                                <div style="padding:24px 28px;">
                                    <table width="100%" cellpadding="0" cellspacing="0">
                                        <tr>
                                            <td width="100%" style="padding-bottom:16px;vertical-align:top;">
                                                <p style="margin:0 0 4px;font-size:10px;letter-spacing:3px;color:rgba(255,248,231,0.35);text-transform:uppercase;">College Name</p>
                                                <p style="margin:0;font-size:17px;color:#FFF8E7;font-weight:700;">{{ $bulkRegistration->college_name }}</p>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td width="100%" style="padding-bottom:16px;vertical-align:top;">
                                                <p style="margin:0 0 4px;font-size:10px;letter-spacing:3px;color:rgba(255,248,231,0.35);text-transform:uppercase;">Contact Person</p>
                                                <p style="margin:0;font-size:15px;color:#FFF8E7;font-weight:600;">{{ $bulkRegistration->contact_person_name }}</p>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td width="100%" style="padding-bottom:16px;vertical-align:top;">
                                                <p style="margin:0 0 4px;font-size:10px;letter-spacing:3px;color:rgba(255,248,231,0.35);text-transform:uppercase;">Email</p>
                                                <p style="margin:0;font-size:14px;color:#FFD700;">{{ $bulkRegistration->contact_email }}</p>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td width="100%" style="vertical-align:top;">
                                                <p style="margin:0 0 4px;font-size:10px;letter-spacing:3px;color:rgba(255,248,231,0.35);text-transform:uppercase;">Phone</p>
                                                <p style="margin:0;font-size:15px;color:#FFF8E7;font-weight:600;">{{ $bulkRegistration->contact_phone }}</p>
                                            </td>
                                        </tr>
                                    </table>
                                </div>
                            </td>
                        </tr>
                    </table>
                </td>
            </tr>

            {{-- ── PAYMENT ── --}}
            <tr>
                <td style="background:#0d0b14;border-left:1px solid rgba(255,140,0,0.25);border-right:1px solid rgba(255,140,0,0.25);padding:16px 24px 0;">
                    <table width="100%" cellpadding="0" cellspacing="0">
                        <tr>
                            <td style="background:rgba(255,215,0,0.05);border:1px solid rgba(255,215,0,0.3);border-radius:16px;padding:24px;text-align:center;vertical-align:middle;">
                                <p style="margin:0 0 6px;font-size:10px;letter-spacing:3px;color:rgba(255,248,231,0.4);text-transform:uppercase;">Bulk Registration Fee Paid</p>
                                <p style="margin:0;font-family:'Cinzel',Georgia,serif;font-size:38px;color:#FFD700;font-weight:900;">₹{{ number_format($bulkRegistration->amount, 0) }}</p>
                                <p style="margin:8px 0 0;font-size:10px;letter-spacing:3px;color:rgba(255,215,0,0.65);text-transform:uppercase;">✓ &nbsp; Payment Confirmed</p>
                            </td>
                        </tr>
                    </table>
                </td>
            </tr>

            {{-- ── NEXT STEPS ── --}}
            <tr>
                <td style="background:#0d0b14;border-left:1px solid rgba(255,140,0,0.25);border-right:1px solid rgba(255,140,0,0.25);padding:16px 24px 0;">
                    <table width="100%" cellpadding="0" cellspacing="0" style="background:linear-gradient(135deg,rgba(255,140,0,0.06),rgba(233,30,140,0.06));border:1px solid rgba(255,255,255,0.07);border-radius:16px;">
                        <tr>
                            <td style="padding:28px;text-align:center;">
                                <p style="margin:0 0 10px;font-size:10px;letter-spacing:4px;color:rgba(255,248,231,0.4);text-transform:uppercase;">📋 Next Steps</p>
                                <p style="margin:0;font-size:14px;color:rgba(255,248,231,0.65);line-height:1.6;">
                                    Our event coordination team will reach out to collect participant details
                                    for each event your college is registering for.
                                </p>
                            </td>
                        </tr>
                    </table>
                </td>
            </tr>

            {{-- ── FOOTER ── --}}
            <tr>
                <td style="background:#0d0b14;border:1px solid rgba(255,140,0,0.25);border-top:none;border-radius:0 0 20px 20px;overflow:hidden;padding-top:24px;">
                    <div style="height:2px;background:linear-gradient(90deg,#FF8C00,#FFD700,#E91E8C,#FF8C00);"></div>
                    <div style="padding:28px 40px;text-align:center;">
                        <p style="margin:0 0 4px;font-size:12px;color:rgba(255,248,231,0.4);">Questions? Reach us at</p>
                        <p style="margin:0 0 16px;font-size:13px;color:#FFD700;">sargamfest@newhorizonindia.edu</p>
                        <p style="margin:0;font-size:10px;color:rgba(255,248,231,0.2);letter-spacing:2px;text-transform:uppercase;">© 2026 Sargam · New Horizon College of Engineering</p>
                    </div>
                </td>
            </tr>

        </table>
    </td>
</tr>
</table>

</body>
</html>
