import { generalResourceFieldsTranslation } from '../providers/i18nProvider';

export const sharedEntityTranslations = {
  user: {
    name: 'משתמש |||| משתמשים',
    fields: {
      ...generalResourceFieldsTranslation,
      email: 'כתובת מייל',
      password: 'סיסמא',
      phoneNumber: 'מספר טלפון',
      userInfo: 'מידע על המשתמש',
      isPaid: 'האם שילם?',
      paymentMethod: 'אופן התשלום',
      mailAddressAlias: 'כתובת המייל ממנה יישלחו מיילים',
      mailAddressTitle: 'שם כתובת המייל',
      bccAddress: 'כתובת מייל לשליחת עותק',
      paymentTrackId: 'תוכנית',
      'additionalData.trialEndDate': 'תאריך חובת תשלום',
      'additionalData.customTrialMessage': 'הודעה מקדימה חובת תשלום',
      'additionalData.customTrialEndedMessage': 'הודעת סיום חובת תשלום',
      'additionalData.customAlertMessage': 'הודעה למשתמש (מוצגת בראש האתר)',
      'additionalData.accessEndDate': 'יום אחרון לגישה (נחסם למחרת)',
    }
  },
  image: {
    name: 'תמונה |||| תמונות',
    fields: {
      ...generalResourceFieldsTranslation,
      fileData: 'תמונה',
      'fileData.src': 'תמונה',
      imageTarget: 'יעד',
    }
  },
  uploaded_file: {
    name: 'קבצים שהועלו',
    fields: {
      ...generalResourceFieldsTranslation,
      title: 'כותרת',
      description: 'תיאור',
      fileData: 'קובץ',
    }
  },
  audit_log: {
    name: 'נתונים שהשתנו',
    fields: {
      ...generalResourceFieldsTranslation,
      entityId: 'מזהה שורה',
      entityName: 'טבלה',
      operation: 'פעולה',
      entityData: 'המידע שהשתנה',
      isReverted: 'שוחזר',
    }
  },
  import_file: {
    name: 'קבצים שיובאו',
    fields: {
      ...generalResourceFieldsTranslation,
      fileName: 'שם הקובץ',
      fileSource: 'מקור הקובץ',
      'metadata.lessonTopic': 'נושא השיעור',
      'metadata.lessonStartTime': 'זמן תחילת השיעור',
      'metadata.lessonEndTime': 'זמן סיום השיעור',
      'metadata.signatureData': 'חתימה',
      entityIds: 'רשומות',
      entityName: 'סוג טבלה',
      fullSuccess: 'הצלחה',
      response: 'תגובה',
    }
  },
  mail_address: {
    name: 'כתובת מייל |||| כתובות מייל',
    fields: {
      ...generalResourceFieldsTranslation,
      alias: 'כתובת המייל',
      entity: 'טבלת יעד',
    }
  },
  page: {
    name: 'הסבר למשתמשים',
    fields: {
      ...generalResourceFieldsTranslation,
      description: 'כותרת',
      value: 'תוכן',
    }
  },
  text: {
    name: 'הודעה |||| הודעות - טבלת אדמין',
    fields: {
      ...generalResourceFieldsTranslation,
      description: 'תיאור',
      value: 'ערך',
      filepath: 'נתיב קובץ שמע',
    }
  },
  text_by_user: {
    name: 'הודעה |||| הודעות',
    fields: {
      ...generalResourceFieldsTranslation,
      description: 'תיאור',
      value: 'ערך',
      filepath: 'נתיב קובץ שמע',
    }
  },
  recieved_mail: {
    name: 'מיילים שהתקבלו',
    fields: {
      ...generalResourceFieldsTranslation,
      from: 'מאת',
      to: 'אל',
      subject: 'כותרת',
      body: 'תוכן',
      entityName: 'טבלת יעד',
      importFileIds: 'קבצים מצורפים',
    }
  },
  yemot_call: {
    name: 'שיחה |||| שיחות',
    fields: {
      ...generalResourceFieldsTranslation,
      phone: 'מאת',
      'phone:$cont': 'מאת',
      'history:$cont': 'חיפוש בתוכן השיחה (למשל ת.ז. תלמידה)',
      currentStep: 'שלב נוכחי',
      hasError: 'שגיאה?',
      errorMessage: 'הודעת שגיאה',
      'errorMessage:$cont': 'הודעת שגיאה',
      lastSentMessage: 'הודעה אחרונה שנשלחה',
      data: 'נתונים',
      isOpen: 'פעיל?',
      apiCallId: 'מזהה שיחה (ימות)',
    }
  },
  payment_track: {
    name: 'מסלול תשלום |||| מסלולי תשלום',
    fields: {
      ...generalResourceFieldsTranslation,
      description: 'תיאור',
      monthlyPrice: 'מחיר חודשי',
      annualPrice: 'מחיר שנתי',
      studentNumberLimit: 'מספר תלמידות',
    }
  },
  phone_template: {
    name: 'תבנית שיחה |||| תבניות שיחות',
    fields: {
      ...generalResourceFieldsTranslation,
      name: 'שם',
      description: 'תיאור',
      messageType: 'סוג הודעה',
      messageText: 'טקסט ההודעה',
      callerId: 'מספר מזהה שיחה',
      isActive: 'פעיל',
      yemotTemplateId: 'מזהה תבנית ימות',
      test_phone: 'מספר טלפון לבדיקה',
      select_template: 'בחר תבנית הודעה',
    },
    messageTypes: {
      text: 'טקסט להקראה (TTS)',
    },
    actions: {
      test: 'שלח שיחת בדיקה',
      send_campaign: 'שליחת הודעות טלפון',
    },
    dialogs: {
      test_title: 'שלח שיחת בדיקה',
    },
    notifications: {
      test_sent: 'שיחת הבדיקה נשלחה בהצלחה',
      test_failed: 'שליחת שיחת הבדיקה נכשלה',
    },
  },
  phone_campaign: {
    name: 'משלוח שיחות |||| משלוחי שיחות',
    fields: {
      ...generalResourceFieldsTranslation,
      phoneTemplateId: 'תבנית',
      status: 'סטטוס',
      yemotCampaignId: 'מזהה קמפיין ימות',
      totalPhones: 'סה"כ שיחות',
      successfulCalls: 'שיחות מוצלחות',
      failedCalls: 'שיחות כושלות',
      errorMessage: 'הודעת שגיאה',
      completedAt: 'הושלם ב',
      dateFrom: 'מתאריך',
      dateTo: 'עד תאריך',
      'createdAt:$gte': 'נוצר אחרי',
      'createdAt:$lte': 'נוצר לפני',
    },
    statuses: {
      pending: 'ממתין',
      running: 'בביצוע',
      completed: 'הושלם',
      failed: 'נכשל',
      cancelled: 'בוטל',
    },
    actions: {
      refresh: 'רענן סטטוס',
    },
    notifications: {
      status_refreshed: 'הסטטוס עודכן בהצלחה',
      refresh_failed: 'עדכון הסטטוס נכשל',
    },
  },
  job: {
    name: 'משימה |||| משימות',
    fields: {
      ...generalResourceFieldsTranslation,
      type: 'סוג',
      'type:$cont': 'סוג',
      status: 'סטטוס',
      'status:$cont': 'סטטוס',
      progress: 'התקדמות',
      attempts: 'ניסיונות',
      error: 'שגיאה',
      result: 'תוצאה',
      completedAt: 'הסתיים בתאריך',
    },
  },
  schedule: {
    name: 'תזמון |||| תזמונים',
    fields: {
      ...generalResourceFieldsTranslation,
      name: 'שם',
      jobType: 'סוג משימה',
      cronExpression: 'ביטוי cron',
      timeZone: 'אזור זמן',
      active: 'פעיל?',
      nextRunAt: 'ריצה הבאה',
      lastRunAt: 'ריצה אחרונה',
    },
  },
  settings: {
    fields: {
      yemotApiKey: 'מפתח API של Yemot',
      phoneNumber: 'מספר טלפון',
    },
  },
};
