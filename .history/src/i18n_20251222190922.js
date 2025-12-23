import i18next from "i18next";

i18next.init({
  resources: {
    en: {
      namespace1: {
        key: "hello from namespace 1",
      },
      namespace2: {
        key: "hello from namespace 2",
      },
    },
    de: {
      namespace1: {
        key: "hallo von namespace 1",
      },
      namespace2: {
        key: "hallo von namespace 2",
      },
    },
  },
});
