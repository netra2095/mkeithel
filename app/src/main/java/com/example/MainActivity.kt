package com.example

import android.annotation.SuppressLint
import android.content.Intent
import android.net.Uri
import android.os.Bundle
import android.webkit.WebResourceRequest
import android.webkit.WebSettings
import android.webkit.WebView
import android.webkit.WebViewClient
import androidx.activity.ComponentActivity
import androidx.activity.SystemBarStyle
import androidx.activity.compose.BackHandler
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.WindowInsets
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.safeDrawing
import androidx.compose.foundation.layout.windowInsetsPadding
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.toArgb
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.viewinterop.AndroidView
import com.example.ui.theme.KhetiMarketTheme
import com.example.ui.theme.KmHeaderGreen
import com.example.ui.theme.KmWarmIvory
import com.example.ui.theme.ThemePreference

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge(
            statusBarStyle = SystemBarStyle.dark(android.graphics.Color.TRANSPARENT)
        )
        setContent {
            KhetiMarketTheme(themePreference = ThemePreference.LIGHT) {
                KhetiWebPageScreen()
            }
        }
    }
}

@SuppressLint("SetJavaScriptEnabled")
@Composable
private fun KhetiWebPageScreen() {
    var webViewRef by remember { mutableStateOf<WebView?>(null) }
    var canGoBack by remember { mutableStateOf(false) }

    BackHandler(enabled = canGoBack) {
        webViewRef?.goBack()
    }

    Box(
        modifier = Modifier
            .fillMaxSize()
            .background(KmHeaderGreen)
            .windowInsetsPadding(WindowInsets.safeDrawing)
    ) {
        AndroidView(
            modifier = Modifier
                .fillMaxSize()
                .testTag("khetimarket_webview"),
            factory = { context ->
                WebView(context).apply {
                    setBackgroundColor(KmWarmIvory.toArgb())
                    settings.javaScriptEnabled = true
                    settings.domStorageEnabled = true
                    settings.allowFileAccess = false
                    settings.allowContentAccess = false
                    settings.mixedContentMode = WebSettings.MIXED_CONTENT_NEVER_ALLOW
                    settings.useWideViewPort = true
                    settings.loadWithOverviewMode = true

                    webViewClient = object : WebViewClient() {
                        override fun shouldOverrideUrlLoading(
                            view: WebView,
                            request: WebResourceRequest
                        ): Boolean {
                            val uri = request.url ?: return false
                            val scheme = uri.scheme?.lowercase()
                            if (uri.toString().startsWith("file:///android_asset/")) {
                                return false
                            }
                            if (scheme == "tel") {
                                val dialIntent = Intent(Intent.ACTION_DIAL, uri)
                                runCatching { context.startActivity(dialIntent) }
                                return true
                            }
                            if (scheme == "sms" || scheme == "smsto") {
                                val smsIntent = Intent(Intent.ACTION_SENDTO, uri)
                                runCatching { context.startActivity(smsIntent) }
                                return true
                            }
                            if (scheme == "https" || scheme == "http" || scheme == "whatsapp") {
                                val viewIntent = Intent(Intent.ACTION_VIEW, Uri.parse(uri.toString()))
                                runCatching { context.startActivity(viewIntent) }
                                return true
                            }
                            return true
                        }

                        override fun onPageFinished(view: WebView?, url: String?) {
                            canGoBack = view?.canGoBack() == true
                        }
                    }

                    loadUrl("file:///android_asset/index.html")
                    webViewRef = this
                }
            },
            update = { view ->
                webViewRef = view
                canGoBack = view.canGoBack()
            }
        )
    }
}
