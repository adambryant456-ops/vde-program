plugins {
    id("com.android.application")
}

android {
    namespace = "com.vdeprogram.app"
    compileSdk = 35

    defaultConfig {
        applicationId = "com.vdeprogram.app"
        minSdk = 24        // Android 7.0 and newer
        targetSdk = 35
        versionCode = 3
        versionName = "1.2"
    }

    // Every build is signed with one permanent key, so new versions install over
    // old ones. The key is NOT in this repo: the GitHub workflow restores it from
    // the private VDE_SIGNING secret. Without it, the build uses a throwaway key.
    val keyFile = file("vde-signing.jks")
    val keyPass = System.getenv("VDE_KEY_PASSWORD")
    signingConfigs {
        if (keyFile.exists() && keyPass != null) {
            create("vde") {
                storeFile = keyFile
                storePassword = keyPass
                keyAlias = "vde"
                keyPassword = keyPass
            }
        }
    }

    buildTypes {
        debug {
            signingConfigs.findByName("vde")?.let { signingConfig = it }
        }
        release {
            isMinifyEnabled = false
            signingConfigs.findByName("vde")?.let { signingConfig = it }
        }
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
}
