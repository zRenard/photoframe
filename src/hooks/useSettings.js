import { useState, useCallback } from 'react';
import defaultConfig from '../config/defaults.json';

// Merge the settings saved in localStorage over the defaults
const loadInitialConfig = () => {
  try {
    const savedSettings = localStorage.getItem('photoframeSettings');
    if (!savedSettings) return defaultConfig;

    const saved = JSON.parse(savedSettings);
    return {
      ...defaultConfig,
      ...saved,
      weather: { ...defaultConfig.weather, ...saved.weather },
      timeDisplay: {
        ...defaultConfig.timeDisplay,
        ...saved.timeDisplay,
        timer: { ...defaultConfig.timeDisplay?.timer, ...saved.timeDisplay?.timer }
      },
      dateDisplay: { ...defaultConfig.dateDisplay, ...saved.dateDisplay }
    };
  } catch (error) {
    console.error('Error loading settings:', error);
    return defaultConfig;
  }
};

export const useSettings = () => {
  // Saved settings are read once, before the first render
  const [initialConfig] = useState(loadInitialConfig);

  // State for all settings
  const [showDate, setShowDate] = useState(initialConfig.dateDisplay.show);
  const [showTime, setShowTime] = useState(initialConfig.timeDisplay.show);
  const [enableCalendar, setEnableCalendar] = useState(initialConfig.dateDisplay.enableCalendar);
  const [firstDayOfWeek, setFirstDayOfWeek] = useState(initialConfig.dateDisplay.firstDayOfWeek || 0);
  const [showImageCounter, setShowImageCounter] = useState(initialConfig.showImageCounter);
  const [showCountdown, setShowCountdown] = useState(initialConfig.showCountdown);
  const [kenBurnsEffect, setKenBurnsEffect] = useState(initialConfig.kenBurnsEffect ?? false);
  const [kenBurnsStyle, setKenBurnsStyle] = useState(initialConfig.kenBurnsStyle ?? 'standard');
  const [vignetteEffect, setVignetteEffect] = useState(initialConfig.vignetteEffect ?? false);
  const [vignetteIntensity, setVignetteIntensity] = useState(initialConfig.vignetteIntensity ?? 60);
  const [countdownPosition, setCountdownPosition] = useState(initialConfig.countdownPosition ?? "bottom-left");
  const [imageCounterPosition, setImageCounterPosition] = useState(initialConfig.imageCounterPosition ?? "bottom-right");
  const [uiControlsPosition, setUiControlsPosition] = useState(initialConfig.uiControlsPosition ?? "top-right");
  const [language, setLanguage] = useState(initialConfig.language);
  const [theme, setTheme] = useState(initialConfig.theme);
  const [rotationTime, setRotationTime] = useState(initialConfig.rotationTime);
  const [timeFormat24h, setTimeFormat24h] = useState(initialConfig.timeDisplay.format24h);
  const [showSeconds, setShowSeconds] = useState(initialConfig.timeDisplay.showSeconds);
  const [imageDisplayMode, setImageDisplayMode] = useState(initialConfig.imageDisplayMode);
  const [slideshowOrder, setSlideshowOrder] = useState(initialConfig.slideshowOrder ?? 'sequential');
  
  // Time and date display settings
  const [timeDisplay, setTimeDisplay] = useState({
    position: initialConfig.timeDisplay.position,
    size: initialConfig.timeDisplay.size
  });
  
  const [dateDisplay, setDateDisplay] = useState({
    position: initialConfig.dateDisplay.position,
    size: initialConfig.dateDisplay.size,
    format: initialConfig.dateDisplay.format
  });

  // Calendar events
  const [calendarEvents, setCalendarEvents] = useState(initialConfig.dateDisplay?.calendarEvents ?? []);

  // Timer settings
  const [timerEnabled, setTimerEnabled] = useState(initialConfig.timeDisplay?.timer?.enabled ?? false);
  const [timerType, setTimerType] = useState(initialConfig.timeDisplay?.timer?.type ?? 'countdown');
  const [countdownHours, setCountdownHours] = useState(initialConfig.timeDisplay?.timer?.countdownHours ?? 0);
  const [countdownMinutes, setCountdownMinutes] = useState(initialConfig.timeDisplay?.timer?.countdownMinutes ?? 5);
  const [countdownSeconds, setCountdownSeconds] = useState(initialConfig.timeDisplay?.timer?.countdownSeconds ?? 0);
  const [timerTimeoutBlinkDuration, setTimerTimeoutBlinkDuration] = useState(initialConfig.timeDisplay?.timer?.timeoutBlinkDuration ?? 10);
  const [countdownFontSize, setCountdownFontSize] = useState(initialConfig.timeDisplay?.timer?.countdownFontSize ?? 'size-4');
  const [chronometerFontSize, setChronometerFontSize] = useState(initialConfig.timeDisplay?.timer?.chronometerFontSize ?? 'size-4');

  // Weather settings
  const [showWeather, setShowWeather] = useState(initialConfig.weather?.show ?? true);
  const [weatherLocation, setWeatherLocation] = useState(initialConfig.weather?.location ?? "Nice, France");
  const [weatherCoordinates, setWeatherCoordinates] = useState(initialConfig.weather?.coordinates ?? { lat: 43.7, lon: 7.25 });
  const [forecastMode, setForecastMode] = useState(initialConfig.weather?.forecastMode ?? "smart");
  const [weatherPosition, setWeatherPosition] = useState(initialConfig.weather?.position ?? "top-right");
  const [weatherUnit, setWeatherUnit] = useState(initialConfig.weather?.unit ?? "metric");
  const [weatherSize, setWeatherSize] = useState(initialConfig.weather?.size ?? "size-2");
  const [weatherRefreshInterval, setWeatherRefreshInterval] = useState(initialConfig.weather?.refreshInterval ?? 60);
  const [showWeatherCountdown, setShowWeatherCountdown] = useState(initialConfig.weather?.showCountdown ?? false);
  const [showAirQuality, setShowAirQuality] = useState(initialConfig.weather?.showAirQuality ?? false);

  // Reset settings to defaults
  const resetToDefaults = useCallback(() => {
    setShowDate(defaultConfig.dateDisplay.show);
    setShowTime(defaultConfig.timeDisplay.show);
    setShowImageCounter(defaultConfig.showImageCounter);
    setKenBurnsEffect(defaultConfig.kenBurnsEffect ?? false);
    setKenBurnsStyle(defaultConfig.kenBurnsStyle ?? 'standard');
    setShowCountdown(defaultConfig.showCountdown);
    setVignetteEffect(defaultConfig.vignetteEffect ?? false);
    setVignetteIntensity(defaultConfig.vignetteIntensity ?? 60);
    setCountdownPosition(defaultConfig.countdownPosition ?? "bottom-left");
    setImageCounterPosition(defaultConfig.imageCounterPosition ?? "bottom-right");
    setUiControlsPosition(defaultConfig.uiControlsPosition ?? "top-right");
    setLanguage(defaultConfig.language);
    setTheme(defaultConfig.theme);
    setRotationTime(defaultConfig.rotationTime);
    setTimeFormat24h(defaultConfig.timeDisplay.format24h);
    setShowSeconds(defaultConfig.timeDisplay.showSeconds);
    setImageDisplayMode(defaultConfig.imageDisplayMode);
    setSlideshowOrder(defaultConfig.slideshowOrder ?? 'sequential');
    
    setTimeDisplay({
      position: defaultConfig.timeDisplay.position,
      size: defaultConfig.timeDisplay.size
    });
    
    setDateDisplay({
      position: defaultConfig.dateDisplay.position,
      size: defaultConfig.dateDisplay.size,
      format: defaultConfig.dateDisplay.format
    });
    
    setEnableCalendar(defaultConfig.dateDisplay.enableCalendar);
    setFirstDayOfWeek(defaultConfig.dateDisplay.firstDayOfWeek || 0);
    setCalendarEvents(defaultConfig.dateDisplay?.calendarEvents ?? []);
    
    // Reset weather settings
    setShowWeather(defaultConfig.weather?.show ?? true);
    setWeatherLocation(defaultConfig.weather?.location ?? "Nice, France");
    setWeatherCoordinates(defaultConfig.weather?.coordinates ?? { lat: 43.7, lon: 7.25 });
    setForecastMode(defaultConfig.weather?.forecastMode ?? "smart");
    setWeatherPosition(defaultConfig.weather?.position ?? "top-right");
    setWeatherUnit(defaultConfig.weather?.unit ?? "metric");
    setWeatherSize(defaultConfig.weather?.size ?? "size-2");
    setWeatherRefreshInterval(defaultConfig.weather?.refreshInterval ?? 60);
    setShowWeatherCountdown(defaultConfig.weather?.showCountdown ?? false);
    setShowAirQuality(defaultConfig.weather?.showAirQuality ?? false);
    
    // Reset timer settings
    setTimerEnabled(defaultConfig.timeDisplay?.timer?.enabled ?? false);
    setTimerType(defaultConfig.timeDisplay?.timer?.type ?? 'countdown');
    setCountdownHours(defaultConfig.timeDisplay?.timer?.countdownHours ?? 0);
    setCountdownMinutes(defaultConfig.timeDisplay?.timer?.countdownMinutes ?? 5);
    setCountdownSeconds(defaultConfig.timeDisplay?.timer?.countdownSeconds ?? 0);
    setTimerTimeoutBlinkDuration(defaultConfig.timeDisplay?.timer?.timeoutBlinkDuration ?? 10);
  }, []);

  // Save settings to localStorage
  const saveSettings = useCallback(() => {
    const settings = {
      language,
      theme,
      imageDisplayMode,
      showImageCounter,
      kenBurnsEffect,
      kenBurnsStyle,
      showCountdown,
      vignetteEffect,
      vignetteIntensity,
      countdownPosition,
      imageCounterPosition,
      uiControlsPosition,
      rotationTime,
      slideshowOrder,
      weather: {
        show: showWeather,
        location: weatherLocation,
        coordinates: weatherCoordinates,
        forecastMode,
        position: weatherPosition,
        unit: weatherUnit,
        size: weatherSize,
        refreshInterval: weatherRefreshInterval,
        showCountdown: showWeatherCountdown,
        showAirQuality: showAirQuality
      },
      timeDisplay: {
        show: showTime,
        format24h: timeFormat24h,
        showSeconds,
        position: timeDisplay.position,
        size: timeDisplay.size,
        timer: {
          enabled: timerEnabled,
          type: timerType,
          countdownHours,
          countdownMinutes,
          countdownSeconds,
          timeoutBlinkDuration: timerTimeoutBlinkDuration,
          countdownFontSize,
          chronometerFontSize,
          position: "below"
        }
      },
      dateDisplay: {
        show: showDate,
        format: dateDisplay.format,
        position: dateDisplay.position,
        size: dateDisplay.size,
        enableCalendar,
        firstDayOfWeek,
        calendarEvents
      }
    };
    
    localStorage.setItem('photoframeSettings', JSON.stringify(settings));
  }, [
    language, theme, imageDisplayMode, showImageCounter, showCountdown, kenBurnsEffect, kenBurnsStyle, vignetteEffect, vignetteIntensity, countdownPosition, imageCounterPosition, uiControlsPosition, rotationTime, slideshowOrder,
    showWeather, weatherLocation, weatherCoordinates, forecastMode, weatherPosition,
    weatherUnit, weatherSize, weatherRefreshInterval, showWeatherCountdown, showAirQuality,
    showTime, timeFormat24h, showSeconds, timeDisplay, timerEnabled, timerType,
    countdownHours, countdownMinutes, countdownSeconds, timerTimeoutBlinkDuration,
    countdownFontSize, chronometerFontSize,
    showDate, dateDisplay, enableCalendar, firstDayOfWeek, calendarEvents
  ]);

  // Validation wrapper for rotationTime
  const setValidatedRotationTime = useCallback((value) => {
    const clampedValue = Math.max(10, Math.min(7200, value)); // 10 seconds to 120 minutes
    setRotationTime(clampedValue);
  }, []);

  // Validation wrapper for vignetteIntensity
  const setValidatedVignetteIntensity = useCallback((value) => {
    const clampedValue = Math.max(10, Math.min(100, value));
    setVignetteIntensity(clampedValue);
  }, []);

  return {
    // Basic settings
    showDate, setShowDate,
    showTime, setShowTime,
    enableCalendar, setEnableCalendar,
    firstDayOfWeek, setFirstDayOfWeek,
    showImageCounter, setShowImageCounter,
    showCountdown, setShowCountdown,
    kenBurnsEffect, setKenBurnsEffect,
    kenBurnsStyle, setKenBurnsStyle,
    vignetteEffect, setVignetteEffect,
    vignetteIntensity, setVignetteIntensity: setValidatedVignetteIntensity,
    countdownPosition, setCountdownPosition,
    imageCounterPosition, setImageCounterPosition,
    uiControlsPosition, setUiControlsPosition,
    language, setLanguage,
    theme, setTheme,
    rotationTime, setRotationTime: setValidatedRotationTime,
    timeFormat24h, setTimeFormat24h,
    showSeconds, setShowSeconds,
    imageDisplayMode, setImageDisplayMode,
    slideshowOrder, setSlideshowOrder,
    
    // Display settings
    timeDisplay, setTimeDisplay,
    dateDisplay, setDateDisplay,
    calendarEvents, setCalendarEvents,
    
    // Timer settings
    timerEnabled, setTimerEnabled,
    timerType, setTimerType,
    countdownHours, setCountdownHours,
    countdownMinutes, setCountdownMinutes,
    countdownSeconds, setCountdownSeconds,
    timerTimeoutBlinkDuration, setTimerTimeoutBlinkDuration,
    countdownFontSize, setCountdownFontSize,
    chronometerFontSize, setChronometerFontSize,
    
    // Weather settings
    showWeather, setShowWeather,
    weatherLocation, setWeatherLocation,
    weatherCoordinates, setWeatherCoordinates,
    forecastMode, setForecastMode,
    weatherPosition, setWeatherPosition,
    weatherUnit, setWeatherUnit,
    weatherSize, setWeatherSize,
    weatherRefreshInterval, setWeatherRefreshInterval,
    showWeatherCountdown, setShowWeatherCountdown,
    showAirQuality, setShowAirQuality,
    
    // Actions
    resetToDefaults,
    saveSettings
  };
};
