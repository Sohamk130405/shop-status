export const translations = {
  en: {
    // Customer page
    grainShopStatus: "Grain Shop Status",
    checkIfOpen: "Check if we are open today",
    today: "Today",
    tomorrow: "Tomorrow",
    open: "Open",
    closed: "Closed",
    reason: "Reason",
    loading: "Loading...",
    error: "Error",
    viewAdminPanel: "Admin Panel",

    // Admin page
    adminPanel: "Admin Panel",
    updateShopStatus: "Update shop status",
    status: "Status",
    selectReason: "Select a reason...",
    enterCustomReason: "Or enter custom reason...",
    updateStatus: "Update Status",
    updating: "Updating...",
    statusUpdatedSuccessfully: "Status updated successfully!",
    failedToUpdateStatus: "Failed to update status",
    viewCustomerPage: "View Customer Page",

    // Reasons
    regularHours: "Regular hours",
    holiday: "Holiday",
    maintenance: "Maintenance",
    stockShortage: "Stock shortage",
    specialEvent: "Special event",
    weather: "Weather",
    other: "Other",
  },
  mr: {
    // Customer page
    grainShopStatus: "धान्य दुकान स्थिती",
    checkIfOpen: "आज आम्ही उघडे आहोत का ते तपासा",
    today: "आज",
    tomorrow: "उद्या",
    open: "उघडे",
    closed: "बंद",
    reason: "कारण",
    loading: "लोड होत आहे...",
    error: "त्रुटी",
    viewAdminPanel: "प्रशासक पॅनल",

    // Admin page
    adminPanel: "प्रशासक पॅनल",
    updateShopStatus: "दुकान स्थिती अपडेट करा",
    status: "स्थिती",
    selectReason: "कारण निवडा...",
    enterCustomReason: "किंवा कस्टम कारण प्रविष्ट करा...",
    updateStatus: "स्थिती अपडेट करा",
    updating: "अपडेट होत आहे...",
    statusUpdatedSuccessfully: "स्थिती यशस्वीरित्या अपडेट झाली!",
    failedToUpdateStatus: "स्थिती अपडेट करण्यात अयशस्वी",
    viewCustomerPage: "ग्राहक पृष्ठ पहा",

    // Reasons
    regularHours: "नियमित तास",
    holiday: "सुट्टी",
    maintenance: "देखभाल",
    stockShortage: "स्टॉक अभाव",
    specialEvent: "विशेष कार्यक्रम",
    weather: "हवामान",
    other: "इतर",
  },
};

export type Language = "en" | "mr";
export type TranslationKey = keyof (typeof translations)["en"];
