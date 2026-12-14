package com.lingo.twostranger;

final class LanguageName {
    static String clean(String input) {
        String value=input.trim().replaceAll("[\\p{Zs}\\t]+"," ");
        if(value.length()>64 || !value.matches("[\\p{L}\\p{M}\\p{Nd} .()'’ʻʼ/،,‐‑–-]+")
            || !value.matches(".*\\p{L}.*")) return "";
        return value;
    }
}
