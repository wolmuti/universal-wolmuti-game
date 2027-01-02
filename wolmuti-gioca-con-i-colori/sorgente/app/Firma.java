import com.android.apksig.ApkSigner;
import java.io.File;
import java.io.FileInputStream;
import java.nio.file.Files;
import java.security.*;
import java.security.cert.CertificateFactory;
import java.security.cert.X509Certificate;
import java.util.*;

/** Firma l'app senza avere la chiave, che resta sul PC.
 *  1) Firma.java app.apk certificato.cer uscita.apk            -> stampa l'impronta da firmare sul PC (RSA, SHA-256, PKCS#1 v1.5)
 *  2) Firma.java app.apk certificato.cer uscita.apk firma.txt  -> mette nell'app la firma ricevuta e la controlla */
public class Firma {
    static byte[] firma, dati;
    static final class Lontana implements PrivateKey {
        public String getAlgorithm() { return "RSA"; } public String getFormat() { return null; } public byte[] getEncoded() { return null; }
    }
    public static final class Spi extends SignatureSpi {
        final java.io.ByteArrayOutputStream b = new java.io.ByteArrayOutputStream();
        protected void engineInitVerify(PublicKey k) throws InvalidKeyException { throw new InvalidKeyException(); }
        protected void engineInitSign(PrivateKey k) throws InvalidKeyException { if (!(k instanceof Lontana)) throw new InvalidKeyException(); b.reset(); }
        protected void engineUpdate(byte x) { b.write(x); } protected void engineUpdate(byte[] x, int o, int l) { b.write(x, o, l); }
        protected byte[] engineSign() throws SignatureException { dati = b.toByteArray(); if (firma == null) throw new SignatureException("da firmare"); return firma; }
        protected boolean engineVerify(byte[] s) { return false; } protected void engineSetParameter(String p, Object v) { } protected Object engineGetParameter(String p) { return null; }
    }
    public static void main(String[] a) throws Exception {
        Provider p = new Provider("Lontana", "1", "") { }; p.put("Signature.SHA256withRSA", Spi.class.getName()); Security.addProvider(p);
        X509Certificate c; try (FileInputStream i = new FileInputStream(a[1])) { c = (X509Certificate) CertificateFactory.getInstance("X.509").generateCertificate(i); }
        if (a.length > 3) firma = Base64.getMimeDecoder().decode(Files.readAllBytes(new File(a[3]).toPath()));
        try {
            new ApkSigner.Builder(List.of(new ApkSigner.SignerConfig.Builder("WOLMUTI", new Lontana(), List.of(c)).build())).setInputApk(new File(a[0])).setOutputApk(new File(a[2]))
                .setMinSdkVersion(26).setV1SigningEnabled(false).setV2SigningEnabled(true).setV3SigningEnabled(false).setV4SigningEnabled(false).build().sign();
        } catch (Exception e) { if (firma != null || dati == null) throw e; }
        if (firma == null) System.out.println("DA FIRMARE " + Base64.getEncoder().encodeToString(MessageDigest.getInstance("SHA-256").digest(dati)));
        else System.out.println("firmata");
    }
}
