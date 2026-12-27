package com.pingo.japones;

import android.app.AlertDialog;
import android.os.Bundle;
import android.webkit.JsResult;
import android.webkit.WebView;
import com.getcapacitor.BridgeActivity;
import com.getcapacitor.BridgeWebChromeClient;

public class MainActivity extends BridgeActivity {

    @Override
    public void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        // Capacitor writes the buttons of window.confirm in English ("Cancel"). The question before leaving a drill
        // gets Android's own words instead, in the phone's language.
        bridge.getWebView().setWebChromeClient(
            new BridgeWebChromeClient(bridge) {
                @Override
                public boolean onJsConfirm(WebView view, String url, String message, final JsResult result) {
                    if (isFinishing()) {
                        result.cancel();
                        return true;
                    }
                    new AlertDialog.Builder(MainActivity.this)
                        .setMessage(message)
                        .setPositiveButton(android.R.string.ok, (dialog, button) -> result.confirm())
                        .setNegativeButton(android.R.string.cancel, (dialog, button) -> result.cancel())
                        .setOnCancelListener(dialog -> result.cancel())
                        .show();
                    return true;
                }
            }
        );
    }
}
