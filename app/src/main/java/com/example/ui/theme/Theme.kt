package com.example.ui.theme

import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Shapes
import androidx.compose.material3.darkColorScheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.runtime.staticCompositionLocalOf
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.dp

private val DarkColorScheme = darkColorScheme(
    primary = KmDarkGreen,
    onPrimary = KmDarkOnGreen,
    primaryContainer = KmDarkSurfaceElevated,
    onPrimaryContainer = KmDarkGreen,
    secondary = KmDarkCyan,
    onSecondary = KmDarkOnCyan,
    secondaryContainer = KmDarkSurfaceElevated,
    onSecondaryContainer = KmDarkCyan,
    tertiary = KmDarkAmber,
    onTertiary = KmDarkOnAmber,
    error = KmDarkRose,
    onError = KmDarkOnRose,
    background = KmDarkBg,
    onBackground = KmDarkInk,
    surface = KmDarkSurface,
    onSurface = KmDarkInk,
    surfaceVariant = KmDarkSurfaceElevated,
    onSurfaceVariant = KmDarkMuted,
    outline = KmDarkBorder,
    outlineVariant = KmDarkBorder
)

private val LightColorScheme = lightColorScheme(
    primary = KmLightGreen,
    onPrimary = KmLightOnGreen,
    primaryContainer = KmLightSurfaceElevated,
    onPrimaryContainer = KmLightGreen,
    secondary = KmLightCyan,
    onSecondary = KmLightOnCyan,
    secondaryContainer = KmLightSurfaceElevated,
    onSecondaryContainer = KmLightCyan,
    tertiary = KmLightAmber,
    onTertiary = KmLightOnAmber,
    error = KmLightRose,
    onError = KmLightOnRose,
    background = KmLightBg,
    onBackground = KmLightInk,
    surface = KmLightSurface,
    onSurface = KmLightInk,
    surfaceVariant = KmLightSurfaceElevated,
    onSurfaceVariant = KmLightMuted,
    outline = KmLightBorder,
    outlineVariant = KmLightBorder
)

data class KhetiSemanticColors(
    val roadOpen: Color,
    val roadSlow: Color,
    val roadBlocked: Color,
    val verifiedCyan: Color,
    val glassFill: Color,
    val gridLine: Color,
    val isDark: Boolean
)

val LocalKhetiColors = staticCompositionLocalOf {
    KhetiSemanticColors(
        roadOpen = KmDarkGreen,
        roadSlow = KmDarkAmber,
        roadBlocked = KmDarkRose,
        verifiedCyan = KmDarkCyan,
        glassFill = Color(0x10FFFFFF),
        gridLine = Color(0x18FFFFFF),
        isDark = true
    )
}

val KhetiShapes = Shapes(
    small = RoundedCornerShape(12.dp),
    medium = RoundedCornerShape(18.dp),
    large = RoundedCornerShape(24.dp)
)

enum class ThemePreference {
    SYSTEM, DARK, LIGHT
}

@Composable
fun KhetiMarketTheme(
    themePreference: ThemePreference = ThemePreference.DARK,
    content: @Composable () -> Unit
) {
    val systemDark = isSystemInDarkTheme()
    val useDark = when (themePreference) {
        ThemePreference.SYSTEM -> systemDark
        ThemePreference.DARK -> true
        ThemePreference.LIGHT -> false
    }

    val colorScheme = if (useDark) DarkColorScheme else LightColorScheme
    val semanticColors = if (useDark) {
        KhetiSemanticColors(
            roadOpen = KmDarkGreen,
            roadSlow = KmDarkAmber,
            roadBlocked = KmDarkRose,
            verifiedCyan = KmDarkCyan,
            glassFill = Color(0x0FFFFFFF),
            gridLine = Color(0x14FFFFFF),
            isDark = true
        )
    } else {
        KhetiSemanticColors(
            roadOpen = KmLightGreen,
            roadSlow = KmLightAmber,
            roadBlocked = KmLightRose,
            verifiedCyan = KmLightCyan,
            glassFill = Color(0xCCFFFFFF),
            gridLine = Color(0x160A3C1E),
            isDark = false
        )
    }

    CompositionLocalProvider(LocalKhetiColors provides semanticColors) {
        MaterialTheme(
            colorScheme = colorScheme,
            typography = KhetiTypography,
            shapes = KhetiShapes,
            content = content
        )
    }
}
