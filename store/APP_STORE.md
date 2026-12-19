# Hocaly: App Store Connect bilgileri

Hepsini App Store Connect'te ilgili alanlara kopyala. Karakter sınırları kontrol edildi (ad 30, alt başlık 30, tanıtım metni 170, anahtar kelime 100, açıklama 4000).

## Genel ayarlar

| Alan | Değer |
|---|---|
| Uygulama adı | Hocaly (alınmışsa "Hocaly: Ders Defteri" gibi bir ek dene) |
| Bundle ID | com.mustafadmrkrn.hocaly |
| Birincil kategori | Üretkenlik (Productivity) |
| İkincil kategori | Eğitim (Education) |
| Fiyat | Ücretsiz |
| Yaş derecesi | 4+ (şiddet, kumar vb. yok, hepsine "Hayır" de) |
| Gizlilik politikası adresi | https://mustafadmrkrn.github.io/dersler-plan/privacy.html |
| Destek adresi | https://mustafadmrkrn.github.io/dersler-plan/support.html |
| Pazarlama adresi | (boş bırakabilirsin) |
| Telif hakkı | 2026 Adın Soyadın |
| Şifreleme beyanı | Info.plist'te ITSAppUsesNonExemptEncryption=false ayarlı, Xcode export compliance sorusu çıkmaz |

## Uygulama Gizliliği formu (App Privacy)

"Veri topluyor musunuz?" → **Evet**. Aşağıdakileri seç. Hepsi için: kullanıcıyla ilişkili = **Evet**, izleme (tracking) için kullanılıyor = **Hayır**, amaç = **Uygulama işlevselliği**.

| Veri türü | Seçenek |
|---|---|
| İletişim bilgisi | E-posta adresi |
| Kullanıcı içeriği | Diğer kullanıcı içeriği (öğrenci adları, ders ve ödeme kayıtları) |
| Tanımlayıcılar | Kullanıcı kimliği (hesap kimliği) |

Başka hiçbir kategoriyi (konum, kullanım verisi, tanılama, satın alma vb.) işaretleme. Uygulamada reklam, analiz ya da çökme raporlama aracı yok.

## Apple inceleme notları (App Review Information)

Giriş gerekli: **Evet**. İncelemeci için ayrı bir deneme hesabı aç (kendi hesabını verme). Aşağıdaki metni doldur.

```
Username: <inceleme için açtığın e-posta>
Password: <inceleme hesabının şifresi>

Notes:
Hocaly is an app for private tutors to track lessons, payments and receivables.
To try the app without signing in, tap "Şimdilik örnek veri" (use sample data) on the sign-in screen.
Account deletion: open the side menu (menu icon, top left) > "Delete account" > enter password > confirm.
Lesson reminders are local notifications: menu > reminder picker. No data is sent to a server for this.
The app has no in-app purchases, no ads and no third-party tracking.
```

E-posta/şifre ile giriş dışında başka giriş yöntemi yok, bu yüzden "Sign in with Apple" zorunlu değil.

## Türkçe

**Ad:** Hocaly

**Alt başlık:** Özel ders ve ödeme takibi

**Tanıtım metni:** Özel ders ve grup derslerini takvimde yönet, ödemeleri ve alacaklarını tek yerden takip et.

**Anahtar kelimeler:** özel ders,ders takip,öğretmen,hoca,eğitmen,ders programı,ödeme,alacak,gelir,defter,takvim,grup dersi

**Bu sürümde yenilikler:** İlk sürüm.

**Açıklama:**

Hocaly, özel ders veren hocalar, eğitmenler ve grup dersi yürütenler için hazırlandı. Dersleri, ödemeleri ve alacakları tek bir sade uygulamada tut.

DERSLERİ KOLAYCA PLANLA
• Öğrenci veya grubu bir kez kaydet, dersler takvime kendiliğinden eklensin.
• Haftalık, iki haftada bir, tek seferlik ya da sınırsız tekrar.
• Başlangıç ve bitiş saatini tek bir küçük takvimden seç.
• Dersi yaptım, ertele ya da iptal olarak işaretle. Ertelerken yeni tarih ve saati seç.

HER DERSİ KAYDET
• Her derse konu ve yorum yaz: "şu işlendi, haftaya şuna geçeceğiz".
• Konular sekmesinde işlenen konuları öğrenci bazında gör.

PARA TAKİBİ
• Alacaklar: kimden ne kadar alacağın var, bir bakışta gör.
• Kısmi ödeme al, tek öğrenci için toplu ödeme gir, yanlış girdiğin ödemeyi geri al.
• Ödemeler: ne zaman ne aldığını ay ay ve yıl yıl izle, yıllık bütçeni gör.
• Aylık kazanç grafikleri ve öğrenci bazında kırılım.

GÜVEN İÇİNDE
• Hesabınla giriş yap, kayıtların cihazların arasında eşitlenir.
• Yanlışlıkla sildiğin ders, ödeme veya kayıt 90 gün boyunca Silinenler bölümünde bekler, tek dokunuşla geri gelir.
• İstediğin zaman yedeğini indir. İstediğin zaman hesabını ve verilerini sil.
• Reklam yok, takip yok.

SANA GÖRE AYARLA
• Türkçe, İngilizce, Almanca ve İspanyolca.
• Açık, koyu ve otomatik görünüm, iki renk teması.
• Para birimi seçimi.
• Derslerden önce isteğe bağlı hatırlatma bildirimi.

Soruların için: destek sayfasındaki e-posta adresine yazabilirsin.

---

## English

**Ad:** Hocaly

**Alt başlık:** Tutor lesson & payment log

**Tanıtım metni:** Manage private and group lessons on a calendar and keep track of payments and what you are owed, all in one place.

**Anahtar kelimeler:** tutor,private lessons,teacher,lesson planner,schedule,payments,income tracker,student,class log

**Bu sürümde yenilikler:** First release.

**Açıklama:**

Hocaly is built for private tutors, instructors and anyone who teaches group classes. Keep your lessons, payments and receivables in one simple app.

PLAN LESSONS EASILY
• Add a student or group once and the lessons appear on your calendar automatically.
• Weekly, every two weeks, one-off or open-ended repeats.
• Pick start and end time in one small calendar.
• Mark a lesson done, postponed or cancelled. When you postpone, choose the new date and time.

KEEP NOTES ON EVERY LESSON
• Write the topic and a comment for each lesson: what you covered and what comes next.
• See covered topics per student in the Topics tab.

TRACK THE MONEY
• Receivables: see who owes you what at a glance.
• Take partial payments, record a bulk payment for one student, and undo a payment you entered by mistake.
• Payments: follow what you received month by month and year by year to see your yearly income.
• Monthly income charts with a per-student breakdown.

SAFE AND IN YOUR CONTROL
• Sign in with your account and your records sync across your devices.
• A lesson, payment or record you delete by accident stays in Deleted items for 90 days and can be restored with one tap.
• Download a backup whenever you like. Delete your account and data whenever you like.
• No ads, no tracking.

MAKE IT YOURS
• Turkish, English, German and Spanish.
• Light, dark and automatic appearance, two colour themes.
• Choose your currency.
• Optional reminder notification before your lessons.

Questions? Email the address on the support page.

---

## Deutsch

**Ad:** Hocaly

**Alt başlık:** Nachhilfe & Zahlungen

**Tanıtım metni:** Verwalte Einzel- und Gruppenunterricht im Kalender und behalte Zahlungen und offene Beträge an einem Ort im Blick.

**Anahtar kelimeler:** Nachhilfe,Privatunterricht,Lehrer,Stundenplan,Zahlungen,Einnahmen,Schüler,Kalender,Unterricht,Tutor

**Bu sürümde yenilikler:** Erste Version.

**Açıklama:**

Hocaly ist für Nachhilfelehrer, Trainer und alle gemacht, die Gruppenkurse geben. Behalte Stunden, Zahlungen und offene Beträge in einer einfachen App im Blick.

STUNDEN EINFACH PLANEN
• Schüler oder Gruppe einmal anlegen, die Stunden erscheinen automatisch im Kalender.
• Wöchentlich, alle zwei Wochen, einmalig oder unbegrenzt wiederholen.
• Start- und Endzeit in einem kleinen Kalender wählen.
• Stunde als gehalten, verschoben oder abgesagt markieren. Beim Verschieben wählst du neues Datum und neue Uhrzeit.

NOTIZEN ZU JEDER STUNDE
• Thema und Kommentar pro Stunde festhalten: was behandelt wurde und was als Nächstes kommt.
• Im Reiter Themen siehst du die behandelten Themen pro Schüler.

GELD IM BLICK
• Offene Beträge: auf einen Blick sehen, wer dir wie viel schuldet.
• Teilzahlungen erfassen, Sammelzahlung für einen Schüler eintragen und versehentliche Zahlungen rückgängig machen.
• Zahlungen: Monat für Monat und Jahr für Jahr sehen, was du erhalten hast.
• Monatliche Einnahmen-Diagramme mit Aufteilung nach Schülern.

SICHER UND UNTER DEINER KONTROLLE
• Mit deinem Konto anmelden, deine Daten werden auf deinen Geräten synchron gehalten.
• Versehentlich gelöschte Stunden, Zahlungen oder Einträge bleiben 90 Tage in den gelöschten Elementen und lassen sich mit einem Tipp wiederherstellen.
• Backup jederzeit herunterladen. Konto und Daten jederzeit löschen.
• Keine Werbung, kein Tracking.

PASSE ES AN
• Türkisch, Englisch, Deutsch und Spanisch.
• Heller, dunkler und automatischer Modus, zwei Farbthemen.
• Währung wählbar.
• Optionale Erinnerung vor deinen Stunden.

Fragen? Schreibe an die E-Mail-Adresse auf der Support-Seite.

---

## Español

**Ad:** Hocaly

**Alt başlık:** Clases y cobros al día

**Tanıtım metni:** Gestiona clases particulares y grupales en un calendario y controla pagos y cobros pendientes en un solo lugar.

**Anahtar kelimeler:** clases particulares,profesor,tutor,horario,cobros,pagos,ingresos,alumnos,calendario,clases,agenda

**Bu sürümde yenilikler:** Primera versión.

**Açıklama:**

Hocaly está pensada para profesores particulares, instructores y quienes dan clases en grupo. Lleva tus clases, pagos y cobros pendientes en una app sencilla.

PLANIFICA LAS CLASES CON FACILIDAD
• Añade un alumno o grupo una vez y las clases aparecen solas en el calendario.
• Repetición semanal, cada dos semanas, única o sin límite.
• Elige la hora de inicio y fin en un pequeño calendario.
• Marca una clase como dada, aplazada o cancelada. Al aplazar, eliges la nueva fecha y hora.

ANOTA CADA CLASE
• Escribe el tema y un comentario por clase: qué se vio y qué viene después.
• En la pestaña Temas ves lo trabajado por alumno.

CONTROLA EL DINERO
• Cobros pendientes: mira de un vistazo quién te debe y cuánto.
• Registra pagos parciales, un pago conjunto para un alumno y deshaz un pago anotado por error.
• Pagos: sigue lo que cobraste mes a mes y año a año.
• Gráficos de ingresos mensuales con desglose por alumno.

SEGURO Y BAJO TU CONTROL
• Inicia sesión con tu cuenta y tus registros se sincronizan entre tus dispositivos.
• Una clase, pago o registro eliminado por error permanece 90 días en Elementos eliminados y se restaura con un toque.
• Descarga una copia cuando quieras. Elimina tu cuenta y tus datos cuando quieras.
• Sin anuncios, sin seguimiento.

PERSONALÍZALA
• Turco, inglés, alemán y español.
• Apariencia clara, oscura o automática, dos temas de color.
• Elige tu moneda.
• Recordatorio opcional antes de tus clases.

¿Preguntas? Escribe al correo de la página de soporte.

---

