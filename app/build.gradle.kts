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
        versionCode = 1
        versionName = "1.0"
    }

    buildTypes {
        release {
            isMinifyEnabled = false
        }
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
}
