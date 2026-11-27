package com.malixmart.app

import android.annotation.SuppressLint
import android.graphics.Bitmap
import android.net.ConnectivityManager
import android.net.NetworkCapabilities
import android.os.Bundle
import android.view.KeyEvent
import android.view.View
import android.webkit.*
import android.widget.Button
import android.widget.ProgressBar
import android.widget.TextView
import androidx.activity.ComponentActivity
import androidx.activity.OnBackPressedCallback

class MainActivity : ComponentActivity() {

    private lateinit var webView: WebView
    private lateinit var progressBar: ProgressBar
    private lateinit var errorLayout: View
    private lateinit var tvErrorMessage: TextView
    private lateinit var btnRetry: Button

    // Default target server URL (10.0.2.2 for Android Emulator to connect to host localhost:3000)
    private var targetUrl = "http://10.0.2.2:3000"

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(createContentView())

        setupWebView()
        setupBackHandler()

        if (isNetworkAvailable()) {
            loadAppUrl(targetUrl)
        } else {
            showErrorScreen("No internet connection available. Please check your network.")
        }
    }

    private fun createContentView(): View {
        val root = android.widget.RelativeLayout(this).apply {
            setBackgroundColor(android.graphics.Color.parseColor("#0A0A0A"))
        }

        webView = WebView(this).apply {
            id = View.generateViewId()
            layoutParams = android.widget.RelativeLayout.LayoutParams(
                android.widget.RelativeLayout.LayoutParams.MATCH_PARENT,
                android.widget.RelativeLayout.LayoutParams.MATCH_PARENT
            )
        }
        root.addView(webView)

        progressBar = ProgressBar(this, null, android.R.attr.progressBarStyleHorizontal).apply {
            id = View.generateViewId()
            max = 100
            progressDrawable = android.graphics.drawable.ColorDrawable(android.graphics.Color.parseColor("#F5C518"))
            layoutParams = android.widget.RelativeLayout.LayoutParams(
                android.widget.RelativeLayout.LayoutParams.MATCH_PARENT,
                8
            ).apply {
                addRule(android.widget.RelativeLayout.ALIGN_PARENT_TOP)
            }
        }
        root.addView(progressBar)

        errorLayout = android.widget.LinearLayout(this).apply {
            orientation = android.widget.LinearLayout.VERTICAL
            gravity = android.view.Gravity.CENTER
            setBackgroundColor(android.graphics.Color.parseColor("#0A0A0A"))
            visibility = View.GONE
            layoutParams = android.widget.RelativeLayout.LayoutParams(
                android.widget.RelativeLayout.LayoutParams.MATCH_PARENT,
                android.widget.RelativeLayout.LayoutParams.MATCH_PARENT
            )
        }

        val tvTitle = TextView(this).apply {
            text = "MALIX MART"
            textSize = 28f
            setTextColor(android.graphics.Color.parseColor("#F5C518"))
            setTypeface(null, android.graphics.Typeface.BOLD)
            gravity = android.view.Gravity.CENTER
        }
        errorLayout.setPadding(32, 32, 32, 32)
        (errorLayout as android.widget.LinearLayout).addView(tvTitle)

        tvErrorMessage = TextView(this).apply {
            text = "Unable to connect to MALIX MART server."
            textSize = 14f
            setTextColor(android.graphics.Color.parseColor("#A1A1AA"))
            gravity = android.view.Gravity.CENTER
            setPadding(0, 16, 0, 24)
        }
        (errorLayout as android.widget.LinearLayout).addView(tvErrorMessage)

        btnRetry = Button(this).apply {
            text = "RETRY CONNECTION"
            setBackgroundColor(android.graphics.Color.parseColor("#F5C518"))
            setTextColor(android.graphics.Color.BLACK)
            setOnClickListener {
                if (isNetworkAvailable()) {
                    errorLayout.visibility = View.GONE
                    webView.visibility = View.VISIBLE
                    loadAppUrl(targetUrl)
                }
            }
        }
        (errorLayout as android.widget.LinearLayout).addView(btnRetry)

        root.addView(errorLayout)
        return root
    }

    @SuppressLint("SetJavaScriptEnabled")
    private fun setupWebView() {
        val settings = webView.settings
        settings.javaScriptEnabled = true
        settings.domStorageEnabled = true
        settings.databaseEnabled = true
        settings.allowFileAccess = true
        settings.allowContentAccess = true
        settings.loadWithOverviewMode = true
        settings.useWideViewPort = true
        settings.setSupportZoom(false)
        settings.cacheMode = WebSettings.LOAD_DEFAULT
        settings.mixedContentMode = WebSettings.MIXED_CONTENT_ALWAYS_ALLOW

        // Custom User-Agent tag
        settings.userAgentString = settings.userAgentString + " MalixMartAndroidApp/1.0"

        webView.webViewClient = object : WebViewClient() {
            override fun onPageStarted(view: WebView?, url: String?, favicon: Bitmap?) {
                progressBar.visibility = View.VISIBLE
                errorLayout.visibility = View.GONE
            }

            override fun onPageFinished(view: WebView?, url: String?) {
                progressBar.visibility = View.GONE
            }

            override fun onReceivedError(
                view: WebView?,
                request: WebResourceRequest?,
                error: WebResourceError?
            ) {
                if (request?.isForMainFrame == true) {
                    showErrorScreen("Failed to load MALIX MART. Please verify dev server is running on port 3000.")
                }
            }

            override fun shouldOverrideUrlLoading(
                view: WebView?,
                request: WebResourceRequest?
            ): Boolean {
                val url = request?.url?.toString() ?: return false
                if (url.startsWith("http://") || url.startsWith("https://")) {
                    view?.loadUrl(url)
                    return true
                }
                return false
            }
        }

        webView.webChromeClient = object : WebChromeClient() {
            override fun onProgressChanged(view: WebView?, newProgress: Int) {
                progressBar.progress = newProgress
                if (newProgress == 100) {
                    progressBar.visibility = View.GONE
                }
            }
        }
    }

    private fun loadAppUrl(url: String) {
        webView.visibility = View.VISIBLE
        errorLayout.visibility = View.GONE
        webView.loadUrl(url)
    }

    private fun showErrorScreen(msg: String) {
        tvErrorMessage.text = msg
        webView.visibility = View.GONE
        errorLayout.visibility = View.VISIBLE
        progressBar.visibility = View.GONE
    }

    private fun setupBackHandler() {
        onBackPressedDispatcher.addCallback(this, object : OnBackPressedCallback(true) {
            override fun handleOnBackPressed() {
                if (webView.canGoBack()) {
                    webView.goBack()
                } else {
                    finish()
                }
            }
        })
    }

    private fun isNetworkAvailable(): Boolean {
        val connectivityManager = getSystemService(CONNECTIVITY_SERVICE) as ConnectivityManager
        val network = connectivityManager.activeNetwork ?: return false
        val capabilities = connectivityManager.getNetworkCapabilities(network) ?: return false
        return capabilities.hasCapability(NetworkCapabilities.NET_CAPABILITY_INTERNET)
    }
}
