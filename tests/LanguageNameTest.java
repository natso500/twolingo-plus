package com.lingo.twostranger;
public class LanguageNameTest {
    public static void main(String[] args){
        for(String name:new String[]{"الملايو","المغربية الدارجة","English (UK)","Português (Brasil)","Bahasa Indonesia","简体中文","हिन्दी","Kurdî","Filipino","pt-BR","ʻŌlelo Hawaiʻi"}){
            if(!LanguageName.clean("  "+name+" ").equals(name))throw new AssertionError(name);
        }
        for(String name:new String[]{" ","456","<script>","🌍","a\nb"})if(!LanguageName.clean(name).isEmpty())throw new AssertionError(name);
        System.out.println("Language input tests passed");
    }
}
