// src/game/competition/life-assets.js
var rows = [
  ["\u751C\u70B9", "\u9910", "\u751F\u65E5\u86CB\u7CD5 \u63D0\u62C9\u7C73\u82CF \u6842\u82B1\u7CD5 \u8349\u8393\u5854 \u5DF4\u65AF\u514B\u86CB\u7CD5 \u5DE7\u514B\u529B\u6D3E \u674F\u4EC1\u997C \u6817\u5B50\u5377 \u8292\u679C\u5E03\u4E01 \u6843\u9165", "\u4E00\u53E3\u6CA1\u52A8\u5C31\u53EA\u5269\u4E2A\u7A7A\u76D2\u4E86", "\u4E0A\u9762\u6CA1\u5199\u540D\u5B57\uFF0C\u6211\u4EE5\u4E3A\u662F\u7ED9\u5168\u961F\u7684", "\u7167\u539F\u6837\u8BA2\u4E86\u4E00\u4EFD", "\u90A3\u662F\u6211\u4E13\u95E8\u7559\u7ED9\u5BB6\u91CC\u4EBA\u7684"],
  ["\u591C\u5BB5", "\u9910", "\u725B\u8089\u5377 \u5BFF\u53F8\u62FC\u76D8 \u70E4\u9E21 \u4E09\u660E\u6CBB \u53C9\u70E7\u5305 \u9E21\u8089\u996D \u624B\u5DE5\u62AB\u8428 \u725B\u8089\u9985\u997C \u867E\u997A \u70E4\u8089\u62CC\u996D", "\u88AB\u4EBA\u62FF\u53BB\u5206\u7ED9\u4E86\u5168\u961F", "\u6211\u6536\u9519\u4E86\u5916\u5356\uFF0C\u6253\u5F00\u7684\u65F6\u5019\u786E\u5B9E\u6CA1\u770B\u5355\u5B50", "\u628A\u665A\u996D\u7684\u94B1\u9000\u4E86\uFF0C\u8FD8\u8BF7\u4E86\u987F\u5BB5\u591C", "\u7B49\u6211\u5FD9\u5B8C\u8FDE\u665A\u996D\u90FD\u6CA1\u4E86"],
  ["\u996E\u54C1", "\u9910", "\u51B0\u7F8E\u5F0F \u4F4E\u7CD6\u5976\u8336 \u9C9C\u69A8\u6A59\u6C41 \u9178\u6885\u6C64 \u8C46\u5976 \u70ED\u53EF\u53EF \u624B\u51B2\u5496\u5561 \u8702\u871C\u6C34 \u7535\u89E3\u8D28\u996E\u6599 \u51B0\u67E0\u6AAC\u8336", "\u88AB\u6362\u6210\u4E86\u767D\u5F00\u6C34", "\u6211\u53EA\u60F3\u770B\u770B\u4ED6\u559D\u7B2C\u4E00\u53E3\u7684\u8868\u60C5", "\u628A\u539F\u6765\u90A3\u676F\u9001\u4E86\u56DE\u6765", "\u62FF\u6211\u7684\u996E\u6599\u505A\u624B\u811A\uFF0C\u8FD9\u73A9\u7B11\u6211\u5F00\u4E0D\u8D77"],
  ["\u7EAA\u5FF5", "\u5BA4", "\u7B7E\u540D\u7403\u8863 \u5408\u5F71\u518C \u65E7\u961F\u65D7 \u7EAA\u5FF5\u56F4\u5DFE \u7EDD\u7248\u6D77\u62A5 \u7B7E\u540D\u5E3D \u5FBD\u7AE0\u518C \u9996\u79C0\u95E8\u7968 \u624B\u5199\u8D3A\u5361 \u7403\u661F\u5361\u518C", "\u51FA\u73B0\u5728\u4E86\u4E49\u5356\u6E05\u5355\u4E0A", "\u6211\u770B\u4E1C\u897F\u6446\u5728\u6350\u8D60\u7BB1\u65C1\u8FB9\uFF0C\u4EE5\u4E3A\u4ED6\u540C\u610F\u4E86", "\u8D76\u5728\u5F00\u5356\u524D\u628A\u4E1C\u897F\u64A4\u4E86\u4E0B\u6765", "\u6211\u53EF\u6CA1\u540C\u610F\u628A\u5B83\u9001\u4EBA"],
  ["\u5956\u54C1", "\u5BA4", "\u7EAA\u5FF5\u94F6\u76D8 \u5C0F\u91D1\u9774 \u6C34\u6676\u5956\u676F \u7EAA\u5FF5\u5956\u724C \u6700\u4F73\u7403\u5458\u5956\u5EA7 \u7EAA\u5FF5\u74F7\u76D8 \u7EAA\u5FF5\u96D5\u50CF \u73BB\u7483\u6446\u4EF6 \u91D1\u5C5E\u7EAA\u5FF5\u724C \u7EAA\u5FF5\u5956\u7AE0", "\u88AB\u62FF\u53BB\u5F53\u5408\u5F71\u9053\u5177\uFF0C\u78D5\u4E86\u4E2A\u89D2", "\u6211\u5C31\u60F3\u8BA9\u5B69\u5B50\u4EEC\u62CD\u5F20\u7167\u7247", "\u81EA\u5DF1\u8054\u7CFB\u4E86\u4FEE\u590D\u5E08", "\u78D5\u574F\u7684\u5730\u65B9\u8FD8\u80FD\u4FEE\u597D\u5417"],
  ["\u978B", "\u8BAD", "\u767D\u8272\u7403\u978B \u65E7\u6218\u9774 \u65B0\u9489\u978B \u5B9A\u5236\u8DD1\u978B \u91D1\u8272\u7403\u978B \u5BA4\u5185\u978B \u8BAD\u7EC3\u978B \u9650\u91CF\u7403\u978B \u590D\u53E4\u7403\u978B \u8D8A\u91CE\u978B", "\u88AB\u7A7F\u53BB\u8E22\u91CE\u7403\uFF0C\u978B\u5E95\u5168\u662F\u6CE5", "\u6211\u4EEC\u7A7F\u4E00\u4E2A\u7801\uFF0C\u6211\u771F\u4EE5\u4E3A\u62FF\u7684\u662F\u81EA\u5DF1\u7684", "\u4EB2\u81EA\u628A\u978B\u5237\u5E72\u51C0\u9001\u4E86\u56DE\u6765", "\u6211\u4E0D\u4ECB\u610F\u501F\uFF0C\u53EF\u603B\u8BE5\u8BF4\u4E00\u58F0"],
  ["\u88C5\u5907", "\u8BAD", "\u62A4\u817F\u677F \u53D1\u5E26 \u62A4\u8155 \u62A4\u819D \u62A4\u8E1D \u8BAD\u7EC3\u80CC\u5FC3 \u4FDD\u6696\u624B\u5957 \u901F\u5E72\u8863 \u8FD0\u52A8\u5934\u5E26 \u538B\u7F29\u88E4", "\u88AB\u4EBA\u85CF\u4E86\u8D77\u6765", "\u6211\u672C\u6765\u51C6\u5907\u7B49\u4ED6\u7B11\u4E86\u5C31\u62FF\u51FA\u6765", "\u5F53\u7740\u5927\u5BB6\u7684\u9762\u628A\u4E1C\u897F\u8FD8\u4E86", "\u6211\u627E\u4E86\u534A\u5C0F\u65F6\uFF0C\u6CA1\u89C9\u5F97\u597D\u7B11"],
  ["\u8863\u7269", "\u8BAD", "\u767D\u886C\u886B \u8FDE\u5E3D\u886B \u7F8A\u6BDB\u886B \u4F11\u95F2\u88E4 \u5939\u514B \u7EAA\u5FF5\u886B \u98CE\u8863 \u8FD0\u52A8\u5916\u5957 \u56F4\u8116 \u65C5\u884C\u5E3D", "\u9001\u6D17\u56DE\u6765\u53D8\u6210\u4E86\u7C89\u8272", "\u7EA2\u889C\u5B50\u662F\u6211\u7684\uFF0C\u6211\u613F\u610F\u8D54", "\u4E70\u4E86\u540C\u6B3E\uFF0C\u8FD8\u9644\u4E86\u4E00\u888B\u5206\u8272\u6D17\u8863\u7247", "\u6211\u660E\u5929\u5C31\u8981\u7A7F\u7684"],
  ["\u6570\u7801", "\u5BA4", "\u624B\u673A \u5E73\u677F\u7535\u8111 \u6E38\u620F\u673A \u76F8\u673A \u7535\u5B50\u4E66\u9605\u8BFB\u5668 \u84DD\u7259\u97F3\u7BB1 \u7B14\u8BB0\u672C\u7535\u8111 \u6295\u5F71\u4EEA \u8FD0\u52A8\u76F8\u673A \u638C\u4E0A\u5F55\u97F3\u673A", "\u88AB\u501F\u8D70\u540E\u6454\u88C2\u4E86\u5916\u58F3", "\u662F\u6211\u6454\u7684\uFF0C\u53EF\u90A3\u9053\u65E7\u5212\u75D5\u4E0D\u7B97\u6211\u7684\u5427", "\u4E3B\u52A8\u627F\u62C5\u4E86\u7EF4\u4FEE\u8D39", "\u8D54\u94B1\u4E5F\u5F97\u5148\u8BF4\u53E5\u5BF9\u4E0D\u8D77\u5427"],
  ["\u968F\u8EAB", "\u65C5", "\u624B\u8868 \u6212\u6307 \u94A5\u5319\u4E32 \u94F6\u624B\u94FE \u8BC1\u4EF6\u5305 \u7EAA\u5FF5\u94A2\u7B14 \u76AE\u5939 \u773C\u955C\u76D2 \u9879\u94FE \u540A\u5760", "\u88AB\u88C5\u8FDB\u4E86\u522B\u4EBA\u7684\u884C\u674E\uFF0C\u5DEE\u70B9\u62A5\u5931", "\u6536\u62FE\u684C\u5B50\u65F6\u6211\u5168\u626B\u8FDB\u5305\u91CC\u4E86", "\u7FFB\u904D\u6240\u6709\u5939\u5C42\u624D\u628A\u4E1C\u897F\u4EA4\u8FD8", "\u6211\u6025\u5F97\u8FDE\u6302\u5931\u7535\u8BDD\u90FD\u62E8\u4E86"],
  ["\u884C\u674E", "\u65C5", "\u767B\u673A\u7BB1 \u8FD0\u52A8\u5305 \u978B\u888B \u5355\u80A9\u5305 \u80CC\u5305 \u624B\u63D0\u888B \u53CC\u80A9\u5305 \u6D17\u6F31\u5305 \u65C5\u884C\u888B \u76F8\u673A\u5305", "\u88AB\u5E26\u4E0A\u4E86\u53E6\u4E00\u8F86\u8F66", "\u8F66\u4E0A\u6709\u4E24\u4E2A\u4E00\u6A21\u4E00\u6837\u7684\u5305", "\u81EA\u638F\u8170\u5305\u53EB\u8F66\u8FFD\u56DE\u4E86\u884C\u674E", "\u4ED6\u8FDE\u884C\u674E\u724C\u90FD\u6CA1\u770B"],
  ["\u6536\u85CF", "\u5BA4", "\u624B\u529E \u6A21\u578B\u8F66 \u8FF7\u4F60\u7403\u573A \u62FC\u88C5\u98DE\u673A \u9650\u91CF\u73A9\u5076 \u6728\u96D5 \u76F8\u6846 \u9676\u74F7\u676F \u97F3\u4E50\u76D2 \u79EF\u6728\u57CE\u5821", "\u88AB\u62FF\u53BB\u62CD\u641E\u7B11\u89C6\u9891\uFF0C\u6454\u6389\u4E86\u4E00\u5757", "\u672C\u6765\u60F3\u9017\u7403\u8FF7\u5F00\u5FC3\u7684", "\u8BF7\u4EBA\u8865\u597D\u4E86\u7F3A\u53E3\uFF0C\u5220\u4E86\u89C6\u9891", "\u6211\u4E0D\u60F3\u770B\u5B83\u88AB\u5168\u7F51\u53D6\u7B11"],
  ["\u4E50\u5668", "\u5BA4", "\u53E3\u7434 \u5409\u4ED6 \u5C24\u514B\u91CC\u91CC \u5C0F\u63D0\u7434 \u624B\u9F13 \u6728\u7B1B \u7535\u5B50\u7434 \u53E3\u98CE\u7434 \u6C99\u9524 \u5361\u6797\u5DF4\u7434", "\u88AB\u4EBA\u5077\u5077\u62FF\u53BB\u7ED9\u805A\u4F1A\u4F34\u594F", "\u6211\u4EE5\u4E3A\u4ED6\u4F1A\u559C\u6B22\u8FD9\u4E2A\u60CA\u559C", "\u628A\u4E50\u5668\u653E\u56DE\u539F\u5904\uFF0C\u8865\u4E86\u4E00\u5F20\u9053\u6B49\u5361", "\u501F\u53BB\u6F14\u51FA\u4E4B\u524D\u80FD\u4E0D\u80FD\u5148\u95EE\u6211"],
  ["\u9910\u5177", "\u9910", "\u4FDD\u6E29\u676F \u5496\u5561\u676F \u9910\u76D2 \u968F\u884C\u676F \u642A\u74F7\u7F38 \u9A6C\u514B\u676F \u73BB\u7483\u676F \u6C34\u58F6 \u4FBF\u5F53\u76D2 \u8336\u676F", "\u88AB\u8D34\u4E0A\u4E86\u4E00\u4E2A\u96BE\u542C\u7684\u5916\u53F7", "\u6211\u4EE5\u4E3A\u4ED6\u4E5F\u559C\u6B22\u8FD9\u4E2A\u7EF0\u53F7", "\u628A\u8D34\u7EB8\u6495\u5E72\u51C0\uFF0C\u5411\u5927\u5BB6\u89E3\u91CA\u4E86\u6765\u7531", "\u6211\u5DF2\u7ECF\u8BF4\u8FC7\u4E0D\u559C\u6B22\u90A3\u4E2A\u79F0\u547C\u4E86"],
  ["\u7167\u7247", "\u5BA4", "\u7AE5\u5E74\u7167 \u6BD5\u4E1A\u7167 \u5BB6\u5EAD\u5408\u5F71 \u8BC1\u4EF6\u7167 \u5A74\u513F\u7167 \u65C5\u884C\u7167 \u5A5A\u793C\u5408\u5F71 \u5165\u961F\u7167 \u65E7\u6821\u7167 \u7EC3\u7403\u65E7\u7167", "\u88AB\u505A\u6210\u4E86\u7FA4\u91CC\u7684\u8868\u60C5\u5305", "\u6211\u53EA\u53D1\u5728\u961F\u91CC\uFF0C\u6CA1\u6253\u7B97\u4F20\u51FA\u53BB", "\u5728\u7FA4\u91CC\u9010\u4E2A\u8054\u7CFB\u6536\u56FE\u7684\u4EBA\u5220\u9664\u526F\u672C", "\u6211\u5BB6\u4EBA\u4E0D\u60F3\u88AB\u4EBA\u8BAE\u8BBA"],
  ["\u793C\u7269", "\u65C5", "\u9999\u6C34 \u793C\u76D2 \u4E1D\u5DFE \u624B\u5957 \u9886\u5E26 \u80F8\u9488 \u76AE\u5E26 \u6728\u68B3 \u53D1\u5939 \u9526\u76D2", "\u88AB\u4EBA\u5F53\u4F5C\u62BD\u5956\u793C\u54C1\u62C6\u5F00\u4E86", "\u5305\u88C5\u548C\u6D3B\u52A8\u5956\u54C1\u4E00\u6A21\u4E00\u6837", "\u627E\u6765\u793C\u54C1\u5E97\u91CD\u65B0\u5305\u597D", "\u6211\u8FD8\u600E\u4E48\u62FF\u5B83\u53BB\u9001\u4EBA"],
  ["\u6218\u672F", "\u8BAD", "\u8BAD\u7EC3\u672C \u6218\u672F\u5939 \u8BB0\u53F7\u7B14 \u8BB0\u5206\u677F \u8BA1\u65F6\u5668 \u6807\u5FD7\u789F \u8BAD\u7EC3\u7403 \u53F7\u7801\u80CC\u5FC3 \u8BAD\u7EC3\u68AF \u5F39\u529B\u5E26", "\u88AB\u62FF\u53BB\u7ED9\u670B\u53CB\u529E\u6BD4\u8D5B\uFF0C\u6CA1\u6309\u65F6\u8FD8", "\u670B\u53CB\u7684\u6BD4\u8D5B\u62D6\u5230\u73B0\u5728\u8FD8\u6CA1\u7ED3\u675F", "\u9A6C\u4E0A\u53EB\u670B\u53CB\u628A\u5668\u6750\u9001\u56DE", "\u6211\u81EA\u5DF1\u7684\u52A0\u7EC3\u600E\u4E48\u529E"],
  ["\u8BFB\u7269", "\u5BA4", "\u6F2B\u753B\u518C \u63A8\u7406\u5C0F\u8BF4 \u8DB3\u7403\u5E74\u9274 \u65C5\u884C\u65E5\u8BB0 \u753B\u518C \u98DF\u8C31 \u6444\u5F71\u96C6 \u81EA\u4F20 \u624B\u8D26 \u8BD7\u96C6", "\u88AB\u7FFB\u5F97\u6EE1\u662F\u6298\u89D2\uFF0C\u8FD8\u5199\u4E86\u6279\u6CE8", "\u6211\u4EE5\u4E3A\u90A3\u662F\u5927\u5BB6\u4F20\u770B\u7684\u526F\u672C", "\u4E70\u6765\u4E00\u672C\u65B0\u7684\uFF0C\u628A\u65E7\u672C\u4E5F\u8FD8\u4E86", "\u90A3\u672C\u91CC\u9762\u5939\u7740\u6211\u81EA\u5DF1\u7684\u7B14\u8BB0"],
  ["\u62A4\u8EAB\u7B26", "\u8BAD", "\u5E78\u8FD0\u889C \u62A4\u8EAB\u7B26 \u65E7\u978B\u5E26 \u5E78\u8FD0\u786C\u5E01 \u7F16\u7EC7\u624B\u73AF \u7EA2\u7EF3 \u65E7\u53F7\u7801\u5E03 \u7EAA\u5FF5\u53D1\u5E26 \u5C0F\u5E03\u5076 \u6728\u724C", "\u88AB\u85CF\u8FDB\u4E86\u6559\u7EC3\u7684\u62BD\u5C49", "\u6211\u60F3\u770B\u770B\u4ED6\u662F\u4E0D\u662F\u771F\u90A3\u4E48\u8FF7\u4FE1", "\u966A\u4ED6\u53BB\u6559\u7EC3\u90A3\u513F\u53D6\u56DE\u4E86\u4E1C\u897F", "\u4ED6\u660E\u77E5\u9053\u8FD9\u5BF9\u6211\u6709\u591A\u91CD\u8981"],
  ["\u624B\u5DE5", "\u5BA4", "\u7D20\u63CF \u6C34\u5F69\u753B \u526A\u7EB8 \u624B\u7ED8\u5730\u56FE \u6F2B\u753B\u539F\u7A3F \u4E66\u6CD5\u4F5C\u54C1 \u62FC\u8D34\u753B \u6D77\u62A5\u8349\u56FE \u7403\u8863\u8BBE\u8BA1\u56FE \u5F69\u94C5\u753B", "\u88AB\u5F53\u6210\u5E9F\u7EB8\u62FF\u53BB\u57AB\u684C\u811A", "\u6211\u53EA\u770B\u4E86\u80CC\u9762\u90A3\u4E00\u5806\u6F14\u7B97\u7EB8", "\u53D6\u51FA\u539F\u7A3F\uFF0C\u5E2E\u5FD9\u538B\u5E73\u88C5\u88F1", "\u6211\u753B\u4E86\u597D\u51E0\u4E2A\u665A\u4E0A"]
], zones = {
  \u9910: "\u961F\u5185\u98DF\u5802 \u8336\u6C34\u95F4 \u9910\u5385\u5305\u95F4 \u9152\u5E97\u9910\u5385 \u7403\u573A\u5496\u5561\u5385 \u5BBF\u820D\u53A8\u623F \u4FF1\u4E50\u90E8\u9910\u5427 \u8BAD\u7EC3\u57FA\u5730\u9910\u5385 \u98DF\u5802\u9732\u53F0 \u4F11\u606F\u5BA4\u9910\u684C\u65C1",
  \u8BAD: "\u4E3B\u573A\u66F4\u8863\u5BA4 \u8BAD\u7EC3\u573A\u8FB9 \u5668\u6750\u5BA4 \u66F4\u8863\u5BA4\u8D70\u5ECA \u7406\u7597\u5BA4\u95E8\u53E3 \u5065\u8EAB\u623F \u5BA4\u5185\u8BAD\u7EC3\u9986 \u57FA\u5730\u6D17\u8863\u623F \u7403\u5458\u50A8\u7269\u533A \u8BAD\u7EC3\u9986\u8D70\u5ECA",
  \u65C5: "\u5927\u5DF4\u8F66\u65C1 \u9152\u5E97\u524D\u53F0 \u673A\u573A\u5019\u8F66\u533A \u8F66\u7AD9\u5927\u5385 \u9152\u5E97\u5927\u5802 \u7403\u961F\u505C\u8F66\u573A \u4FF1\u4E50\u90E8\u5927\u95E8\u53E3 \u9152\u5E97\u7535\u68AF\u53E3 \u706B\u8F66\u7AD9\u68C0\u7968\u53E3 \u5927\u5DF4\u884C\u674E\u8231\u65C1",
  \u5BA4: "\u961F\u5458\u4F11\u606F\u5BA4 \u6D3B\u52A8\u5BA4 \u5BBF\u820D\u5927\u5385 \u4FF1\u4E50\u90E8\u4F1A\u5BA2\u5385 \u7403\u961F\u653E\u6620\u5BA4 \u7403\u5458\u516C\u5BD3 \u8BBF\u5BA2\u4F11\u606F\u533A \u4FF1\u4E50\u90E8\u5C55\u5385 \u57FA\u5730\u4F11\u95F2\u533A \u4F1A\u8BAE\u5BA4",
  \u5BB4: "\u793E\u533A\u793C\u5802 \u7403\u8FF7\u9152\u9986 \u6CB3\u8FB9\u9910\u5385 \u8001\u8857\u8336\u697C \u79C1\u623F\u83DC\u9986 \u9732\u5929\u82B1\u56ED \u5C0F\u5267\u573A \u4F1A\u6240\u9910\u5385 \u5C4B\u9876\u82B1\u56ED \u6D77\u9C9C\u9910\u9986",
  \u5584: "\u793E\u533A\u7403\u573A \u5C0F\u5B66\u64CD\u573A \u5C11\u5E74\u5BAB \u5E02\u56FE\u4E66\u9986 \u4F53\u80B2\u516C\u56ED \u798F\u5229\u4E2D\u5FC3 \u5B66\u6821\u793C\u5802 \u8001\u7403\u573A \u57CE\u5E02\u5E7F\u573A \u516C\u76CA\u96C6\u5E02",
  \u5174: "\u6D3B\u52A8\u4E2D\u5FC3 \u7403\u5458\u4FF1\u4E50\u90E8 \u6587\u5316\u9986 \u793E\u533A\u6D3B\u52A8\u5BA4 \u90BB\u91CC\u4F1A\u9986 \u9752\u5E74\u4E2D\u5FC3 \u57FA\u5730\u5C0F\u793C\u5802 \u521B\u610F\u5DE5\u574A \u4F11\u95F2\u4F1A\u6240 \u8857\u9053\u6587\u5316\u7AD9",
  \u5A92: "\u65B0\u95FB\u53D1\u5E03\u5385 \u91C7\u8BBF\u533A \u4FF1\u4E50\u90E8\u76F4\u64AD\u95F4 \u6DF7\u5408\u91C7\u8BBF\u533A \u7535\u53F0\u5F55\u97F3\u5BA4 \u7535\u89C6\u6F14\u64AD\u5385 \u7403\u5458\u901A\u9053 \u4F53\u80B2\u9891\u9053\u76F4\u64AD\u95F4 \u65B0\u95FB\u4E2D\u5FC3 \u8F6C\u64AD\u8F66\u65C1"
}, vocab = {
  hobby: "\u56F4\u68CB \u8C61\u68CB \u98DE\u9556 \u684C\u4E0A\u8DB3\u7403 \u62FC\u56FE \u98DE\u884C\u68CB \u56FD\u9645\u8C61\u68CB \u53E3\u7434 \u6298\u7EB8 \u4E66\u6CD5 \u526A\u7EB8 \u624B\u5DE5\u6728\u96D5 \u63D2\u82B1 \u7D20\u63CF \u6C34\u5F69 \u6A21\u578B\u62FC\u88C5 \u65E7\u8863\u6539\u9020 \u62FC\u5E03 \u4E66\u7C4D\u88C5\u5E27 \u5373\u5174\u559C\u5267 \u9B54\u672F \u8C1C\u8BED \u8BD7\u6B4C\u6717\u8BF5 \u6570\u72EC \u6444\u5F71 \u624B\u51B2\u5496\u5561 \u8336\u827A \u8131\u53E3\u79C0 \u5409\u4ED6 \u5F39\u5531 \u4E50\u9AD8\u79EF\u6728 \u7535\u5F71\u914D\u97F3 \u7EB8\u724C\u620F\u6CD5 \u6CB9\u753B \u5FEB\u677F \u76F8\u58F0 \u9752\u82B1\u7ED8\u5236 \u6C99\u753B \u6F2B\u753B \u7C98\u571F\u5851\u5F62 \u7ED8\u672C\u521B\u4F5C \u8F6F\u7B14\u5B57 \u6728\u5076\u620F \u7AF9\u7F16 \u65E7\u7269\u4FEE\u8865 \u73E0\u7B97 \u5FC3\u7B97 \u901F\u5199 \u9EA6\u79C6\u753B \u76AE\u5F71\u620F \u62FC\u8C46 \u8F6F\u9676 \u9676\u827A \u7F16\u66F2 \u7AF9\u7B1B \u53E4\u5178\u97F3\u4E50\u9274\u8D4F \u53E3\u6280 \u6253\u51FB\u4E50 \u76AE\u5177\u5236\u4F5C \u56FD\u753B",
  fans: "\u5C0F\u7403\u8FF7\u770B\u53F0\u5F00\u653E\u65E5 \u65E7\u7403\u8863\u4E49\u5356 \u76F2\u4EBA\u8DB3\u7403\u4F53\u9A8C\u65E5 \u6821\u56ED\u8BFB\u4E66\u4F1A \u5C11\u5E74\u8054\u961F\u9881\u5956\u793C \u9000\u5F79\u7403\u5458\u52DF\u6350\u4F1A \u793E\u533A\u6148\u5584\u62CD\u5356 \u5C11\u5E74\u5B88\u95E8\u5458\u89C1\u9762\u4F1A \u516C\u76CA\u732E\u4E66\u6D3B\u52A8 \u513F\u7AE5\u7ED8\u753B\u5C55 \u7403\u8FF7\u6444\u5F71\u5C55 \u793E\u533A\u6025\u6551\u8BFE\u5802 \u65E7\u7403\u573A\u4FEE\u7F2E\u52DF\u6B3E \u6B8B\u969C\u7403\u8FF7\u89C2\u8D5B\u4F53\u9A8C \u5931\u7269\u8BA4\u9886\u6D3B\u52A8 \u9752\u5C11\u5E74\u53CD\u9738\u51CC\u8BB2\u5EA7 \u4E49\u5DE5\u8868\u5F70\u4F1A \u6821\u56ED\u4F53\u80B2\u8282 \u513F\u7AE5\u8282\u76EE\u5F55\u5236 \u516C\u76CA\u914D\u97F3\u4F1A \u7403\u8FF7\u6545\u4E8B\u5206\u4EAB\u4F1A \u793E\u533A\u8054\u8D5B\u62BD\u7B7E \u7403\u573A\u5386\u53F2\u5C55\u89C8 \u8D5B\u5B63\u76F8\u518C\u7B7E\u552E\u4F1A \u8001\u7403\u8FF7\u8336\u8BDD\u4F1A \u5C0F\u8BB0\u8005\u63D0\u95EE\u4F1A \u5C0F\u7403\u7AE5\u9009\u62D4\u65E5 \u793E\u533A\u7403\u8863\u4FEE\u8865\u65E5 \u65B0\u4EBA\u6B22\u8FCE\u4F1A \u6148\u5584\u5408\u5531\u6392\u7EC3",
  gather: "\u751F\u65E5\u5BB4 \u7403\u573A\u7FFB\u65B0\u7B54\u8C22\u5BB4 \u4E54\u8FC1\u5BB4 \u8001\u8857\u574A\u805A\u9910 \u8001\u53CB\u91CD\u805A \u5BB6\u5EAD\u805A\u4F1A \u65B0\u5E97\u5F00\u4E1A\u5BB4 \u7403\u8FF7\u4F1A\u5468\u5E74\u5BB4 \u5BB6\u4E61\u83DC\u54C1\u9274\u4F1A \u540C\u5B66\u4F1A \u65B0\u4E66\u9996\u53D1\u5BB4 \u7403\u8FF7\u520A\u7269\u521B\u520A\u5BB4 \u6444\u5F71\u5C55\u7B54\u8C22\u4F1A \u4E50\u961F\u9996\u6F14\u5E86\u529F\u5BB4 \u4E49\u5356\u7B54\u8C22\u4F1A \u4E2A\u4EBA\u753B\u5C55\u5F00\u5E55\u9152\u4F1A \u7403\u8FF7\u5408\u5531\u56E2\u805A\u4F1A \u5BB6\u4EBA\u5BFF\u5BB4 \u65B0\u4EBA\u6B22\u8FCE\u5BB4 \u793E\u533A\u5FD7\u613F\u8005\u805A\u9910",
  food: "\u9C7C\u4E38\u6C64 \u70E4\u9C7C \u83E0\u841D\u996D \u7117\u571F\u8C46 \u8611\u83C7\u6C64 \u70E4\u7389\u7C73 \u5976\u6CB9\u7096\u83DC \u84B8\u997A \u9762\u5305\u5E03\u4E01 \u6D77\u9C9C\u996D \u8471\u6CB9\u9762 \u624B\u64C0\u9762 \u571F\u8C46\u6CE5 \u756A\u8304\u725B\u8169 \u7C9F\u7C73\u7FB9 \u6E05\u84B8\u9C7C \u725B\u8089\u9762 \u86CB\u5305\u996D \u5496\u55B1\u996D \u70E4\u7F8A\u6392 \u6C34\u679C\u8336 \u7CEF\u7C73\u7CD5 \u829D\u58EB\u5377 \u7EA2\u7CD6\u7CCD\u7C91 \u9999\u8349\u5E03\u4E01 \u6842\u82B1\u51BB \u7CD6\u6C34 \u51B0\u7C89 \u7126\u7CD6\u5E03\u4E01 \u9E21\u86CB\u4ED4 \u67E0\u6AAC\u631E \u871C\u8C46\u51B0 \u9EBB\u85AF \u8C46\u82B1 \u70E4\u82F9\u679C \u8292\u679C\u51B0 \u5976\u6CB9\u6CE1\u8299 \u70ED\u725B\u5976 \u5976\u6CB9\u86CB\u7CD5 \u674F\u4EC1\u8336",
  night: "\u8F66\u94A5\u5319\u843D\u5728\u4E86\u5305\u95F4\u91CC \u672B\u73ED\u8F66\u63D0\u524D\u6536\u4E86 \u4E24\u4E2A\u4EBA\u90FD\u8BB0\u9519\u4E86\u96C6\u5408\u5730\u70B9 \u8F66\u5728\u534A\u9053\u629B\u951A\u4E86 \u53EB\u6765\u7684\u8F66\u5F00\u5230\u4E86\u540C\u540D\u7684\u53E6\u4E00\u5BB6\u5E97 \u4ED6\u7559\u4E0B\u6765\u5E2E\u5FD9\u6E05\u573A \u4ED6\u88AB\u4E00\u7FA4\u8981\u5408\u5F71\u7684\u7403\u8FF7\u56F4\u4F4F\u4E86 \u56DE\u7A0B\u78B0\u4E0A\u4E86\u5927\u5835\u8F66 \u4ED6\u7B54\u5E94\u7ED9\u6BCF\u4E2A\u5B69\u5B50\u90FD\u7B7E\u540D \u4ED6\u628A\u5916\u5957\u843D\u5728\u4E86\u5EA7\u4F4D\u4E0A\u53C8\u6298\u56DE\u53BB\u53D6",
  family: "\u966A\u5BB6\u4EBA\u505A\u68C0\u67E5 \u53C2\u52A0\u4EB2\u59D0\u59D0\u7684\u5A5A\u793C \u56DE\u8001\u5BB6\u53C2\u52A0\u5BB6\u5EAD\u805A\u4F1A \u5E2E\u7236\u6BCD\u642C\u5BB6 \u53BB\u673A\u573A\u63A5\u591A\u5E74\u672A\u89C1\u7684\u4EB2\u4EBA \u966A\u5BB6\u4EBA\u529E\u8BC1\u4EF6 \u966A\u7236\u4EB2\u53C2\u52A0\u9000\u4F11\u4EEA\u5F0F \u5E2E\u6BCD\u4EB2\u7167\u6599\u65B0\u5E97 \u53C2\u52A0\u5F1F\u5F1F\u7684\u6BD5\u4E1A\u5178\u793C \u56DE\u5BB6\u4FEE\u6F0F\u6C34\u7684\u623F\u5B50",
  media: "\u66F4\u8863\u5BA4\u91CC\u8C01\u8BF4\u4E86\u7B97 \u8C01\u7684\u85AA\u6C34\u6700\u503C\u5F97\u6DA8 \u4FF1\u4E50\u90E8\u8BE5\u628A\u94B1\u82B1\u5728\u54EA\u513F \u8C01\u8BE5\u591A\u8E22\u51E0\u573A \u4E3B\u6559\u7EC3\u6700\u4FE1\u4EFB\u8C01 \u8D5B\u524D\u8C01\u6700\u7D27\u5F20 \u8C01\u8BE5\u4EE3\u8868\u7403\u961F\u53D1\u8A00 \u4ECA\u5E74\u8C01\u6700\u8BA9\u4EBA\u610F\u5916 \u8C01\u7684\u8BAD\u7EC3\u6700\u8BA4\u771F \u8C01\u662F\u66F4\u8863\u5BA4\u91CC\u6700\u6709\u8DA3\u7684\u4EBA"
};
for (let d of [zones, vocab]) for (let k in d) d[k] = d[k].split(" ");
var assets = { zones, vocab, rows: rows.map(([key3, z, items, incident2, excuse, fix, why]) => ({ key: key3, z, items: items.split(" "), incident: incident2, excuse, fix, why })) };

// src/game/data/player-entities.js
var OBEY_COACHABILITY = Object.freeze({ "-2": 0.15, "-1": 0.35, 0: 0.55, 1: 0.75, 2: 0.92 });
function entity({
  entityId,
  side,
  num,
  name,
  age: age2,
  foot,
  primaryPos,
  secondaryPos,
  marketValueM,
  wageK,
  archetypeId,
  archetypeLabel,
  summary,
  attributes: attributes2,
  preferences,
  habit,
  leading
}) {
  let xObey = Math.max(-2, Math.min(2, Math.round(preferences.xObey ?? 0))), coachability = OBEY_COACHABILITY[String(xObey)] ?? 0.55;
  return Object.freeze({
    entityId,
    side,
    num,
    name,
    age: age2,
    foot,
    primaryPos,
    secondaryPos,
    marketValueM,
    wageK,
    archetypeId,
    archetypeLabel,
    summary,
    attributes: Object.freeze([...attributes2]),
    preferences: Object.freeze({
      xBall: preferences.xBall ?? 0,
      xRisk: preferences.xRisk ?? 0,
      xFinish: preferences.xFinish ?? 0,
      xRun: preferences.xRun ?? 0,
      xDefense: preferences.xDefense ?? 0,
      xWidth: preferences.xWidth ?? 0,
      xObey,
      xTough: preferences.xTough ?? 0
    }),
    tendency: Object.freeze({ habit, leading, coachability })
  });
}
var HOME_ENTITIES = [
  entity({
    entityId: "H01",
    side: 0,
    num: 1,
    name: "\u6797\u5DDD",
    age: 27,
    foot: "\u53F3\u811A",
    primaryPos: "\u95E8\u5C06",
    secondaryPos: "\u2014",
    marketValueM: 24,
    wageK: 65,
    archetypeId: "shot_stopper_gk",
    archetypeLabel: "\u95E8\u7EBF\u7A33\u5B88\u795E\u9488",
    summary: "\u7CBE\u795E7\u7684\u4F20\u7EDF\u95E8\u5C06\uFF0C\u53D7\u538B\u7EDD\u4E0D\u73A9\u706B\u679C\u65AD\u89E3\u56F4\uFF0C\u4E22\u7403\u540E\u8F83\u80FD\u7A33\u4F4F\u5FC3\u6001\u3002",
    attributes: [5, 3, 8, 5, 6, 3, 1, 2, 7, 7, 3, 9],
    preferences: { xBall: -1, xRisk: -2, xFinish: 0, xRun: 0, xDefense: -1, xWidth: 0, xObey: 1, xTough: 0 },
    habit: "balanced",
    leading: "protect"
  }),
  entity({
    entityId: "H02",
    side: 0,
    num: 2,
    name: "\u5468\u542F",
    age: 23,
    foot: "\u5DE6\u811A",
    primaryPos: "\u5DE6\u540E\u536B",
    secondaryPos: "\u5DE6\u7FFC\u536B",
    marketValueM: 36,
    wageK: 85,
    archetypeId: "marauding_wingback",
    archetypeLabel: "\u72C2\u98D9\u5957\u8FB9\u7FFC\u536B",
    summary: "\u9177\u7231\u5957\u8FB9\u8D85\u8F66\u4F20\u4E2D\uFF1B\u7EAA\u5F8B\u504F\u81EA\u4E3B(\u22121)\u4E14\u7CBE\u795E4\uFF0C\u9006\u98CE\u6216\u8FDE\u7EED\u88AB\u65AD\u65F6\u5BB9\u6613\u5FC3\u6001\u6025\u8E81\u6389\u72B6\u6001\u3002",
    attributes: [9, 8, 8, 7, 6, 7, 4, 6, 6, 4, 4, 1],
    preferences: { xBall: 1, xRisk: 1, xFinish: -1, xRun: 2, xDefense: 1, xWidth: 2, xObey: -1, xTough: 0 },
    habit: "dribble",
    leading: "attack"
  }),
  entity({
    entityId: "H03",
    side: 0,
    num: 3,
    name: "\u79E6\u8FDC",
    age: 29,
    foot: "\u53F3\u811A",
    primaryPos: "\u4E2D\u536B",
    secondaryPos: "\u540E\u8170",
    marketValueM: 44,
    wageK: 110,
    archetypeId: "stopper_cb",
    archetypeLabel: "\u9632\u7A7A\u5B9A\u6D77\u94C1\u536B",
    summary: "\u94C1\u5F8B\u670D\u4ECE(+2)\u4E14\u7CBE\u795E8\u7684\u540E\u9632\u7EDF\u5E05\uFF0C\u9006\u5883\u4E2D\u503E\u5411\u7A33\u5B88\uFF0C\u6B7B\u5B88\u9632\u7EBF\u7EDD\u4E0D\u5192\u8FDB\u3002",
    attributes: [5, 3, 8, 5, 5, 3, 2, 9, 9, 8, 9, 1],
    preferences: { xBall: -2, xRisk: -2, xFinish: -2, xRun: -2, xDefense: -2, xWidth: 0, xObey: 2, xTough: 1 },
    habit: "pass",
    leading: "protect"
  }),
  entity({
    entityId: "H04",
    side: 0,
    num: 4,
    name: "\u8BB8\u9A81",
    age: 25,
    foot: "\u5DE6\u811A",
    primaryPos: "\u4E2D\u536B",
    secondaryPos: "\u5DE6\u540E\u536B",
    marketValueM: 38,
    wageK: 95,
    archetypeId: "ball_playing_cb",
    archetypeLabel: "\u5E26\u5200\u51FA\u7403\u4E2D\u536B",
    summary: "\u811A\u4E0B\u7EC6\u817B\u6562\u5E26\u7403\u5F15\u9632\u5E76\u9001\u7A7F\u900F\u76F4\u585E\uFF0C\u7EAA\u5F8B\u5E73\u8861(0)\uFF0C\u7CBE\u795E6\u5E38\u6001\u6297\u538B\u3002",
    attributes: [6, 7, 8, 8, 8, 6, 3, 8, 7, 6, 7, 1],
    preferences: { xBall: 1, xRisk: 2, xFinish: -1, xRun: 1, xDefense: 1, xWidth: 0, xObey: 0, xTough: 0 },
    habit: "dribble",
    leading: "spread"
  }),
  entity({
    entityId: "H05",
    side: 0,
    num: 5,
    name: "\u7F57\u91CE",
    age: 28,
    foot: "\u53F3\u811A",
    primaryPos: "\u53F3\u540E\u536B",
    secondaryPos: "\u4E2D\u536B",
    marketValueM: 30,
    wageK: 75,
    archetypeId: "stay_back_fb",
    archetypeLabel: "\u5185\u6536\u7A33\u5B88\u8FB9\u95F8",
    summary: "\u4E0E\u5468\u542F\u622A\u7136\u76F8\u53CD\u7684\u7A33\u5065\u6D3E\u8FB9\u536B\uFF0C\u670D\u4ECE\u6EE1\u6863(+2)\u3001\u7CBE\u795E7\uFF0C\u81EA\u89C9\u7559\u5B88\u5185\u6536\u4FDD\u62A4\u4E2D\u536B\u3002",
    attributes: [7, 5, 8, 7, 7, 5, 3, 8, 7, 7, 6, 1],
    preferences: { xBall: -1, xRisk: -2, xFinish: -2, xRun: -2, xDefense: -2, xWidth: -1, xObey: 2, xTough: 1 },
    habit: "pass",
    leading: "protect"
  }),
  entity({
    entityId: "H06",
    side: 0,
    num: 6,
    name: "\u6C88\u9A70",
    age: 27,
    foot: "\u53F3\u811A",
    primaryPos: "\u540E\u8170",
    secondaryPos: "\u4E2D\u536B",
    marketValueM: 46,
    wageK: 115,
    archetypeId: "destroyer_dm",
    archetypeLabel: "\u94C1\u8840\u626B\u8361\u517D\u8170",
    summary: "\u7CBE\u795E7\u7684\u9632\u5B88\u540E\u8170\uFF0C\u670D\u4ECE+2\u3001\u51F6\u72E0+2\uFF0C\u8D34\u8EAB\u7EDE\u6740\u6301\u7403\u4EBA\uFF0C\u65AD\u7403\u540E\u7ACB\u523B\u4EA4\u7ED9\u6838\u5FC3\u3002",
    attributes: [7, 4, 9, 7, 7, 4, 4, 9, 9, 7, 7, 1],
    preferences: { xBall: -2, xRisk: -1, xFinish: -2, xRun: -2, xDefense: 2, xWidth: -1, xObey: 2, xTough: 2 },
    habit: "pass",
    leading: "protect"
  }),
  entity({
    entityId: "H07",
    side: 0,
    num: 7,
    name: "\u987E\u822A",
    age: 28,
    foot: "\u53F3\u811A",
    primaryPos: "\u4E2D\u573A",
    secondaryPos: "\u540E\u8170",
    marketValueM: 60,
    wageK: 145,
    archetypeId: "deep_playmaker",
    archetypeLabel: "\u624B\u672F\u5200\u8282\u62CD\u5668",
    summary: "\u56DE\u64A4\u7403\u540E\u68B3\u7406\u7684\u5927\u8111\uFF0C\u4E00\u811A\u8F6C\u79FB\u76F4\u585E\uFF1B\u670D\u4ECE\u6EE1\u6863(+2)\u4E14\u7CBE\u795E9\uFF0C\u9006\u5883\u4E2D\u6700\u53EF\u9760\u7684\u5B9A\u76D8\u661F\u3002",
    attributes: [6, 5, 8, 9, 9, 7, 5, 6, 5, 9, 4, 1],
    preferences: { xBall: -2, xRisk: 1, xFinish: -2, xRun: -2, xDefense: -1, xWidth: -1, xObey: 2, xTough: -1 },
    habit: "pass",
    leading: "spread"
  }),
  entity({
    entityId: "H08",
    side: 0,
    num: 8,
    name: "\u9648\u6717",
    age: 24,
    foot: "\u53F3\u811A",
    primaryPos: "\u4E2D\u573A",
    secondaryPos: "\u524D\u8170",
    marketValueM: 42,
    wageK: 100,
    archetypeId: "box_to_box_cm",
    archetypeLabel: "\u540E\u6392\u91CD\u70AEB2B",
    summary: "\u4F53\u80FD\u5145\u6C9B\u7684\u5168\u80FD\u51B2\u51FB\u4E2D\u573A\uFF0C\u9177\u7231\u4ECE\u4E8C\u7EBF\u5927\u6B65\u524D\u63D2\u6740\u5165\u7981\u533A\u62A2\u70B9\u4E0E\u8FDC\u5C04\u3002",
    attributes: [8, 7, 9, 7, 7, 7, 7, 7, 7, 6, 6, 1],
    preferences: { xBall: 1, xRisk: 1, xFinish: 1, xRun: 2, xDefense: 1, xWidth: 0, xObey: 0, xTough: 1 },
    habit: "shoot",
    leading: "attack"
  }),
  entity({
    entityId: "H09",
    side: 0,
    num: 9,
    name: "\u97E9\u9510",
    age: 22,
    foot: "\u53F3\u811A",
    primaryPos: "\u5DE6\u8FB9\u950B",
    secondaryPos: "\u524D\u950B",
    marketValueM: 68,
    wageK: 160,
    archetypeId: "maverick_inside_fw",
    archetypeLabel: "\u5185\u5207\u7206\u5C04\u72EC\u72FC",
    summary: "\u5929\u8D4B\u70B8\u88C2\u4F46\u6781\u5EA6\u81EA\u4E3B(\u22122)\u4E14\u7CBE\u795E4\uFF01\u987A\u98CE\u65E0\u89E3\uFF0C\u4E00\u65E6\u843D\u540E\u6216\u8FDE\u8D25\u6613\u5FC3\u6001\u5D29\u76D8\u5BFC\u81F4\u5E26\u7403\u88AB\u65AD\u5C04\u98DE\uFF0C\u5374\u7167\u6837\u5934\u94C1\u72EC\u5E72\u3002",
    attributes: [9, 9, 7, 6, 8, 9, 8, 3, 5, 4, 3, 1],
    preferences: { xBall: 2, xRisk: 2, xFinish: 2, xRun: 1, xDefense: -1, xWidth: -2, xObey: -2, xTough: 0 },
    habit: "shoot",
    leading: "attack"
  }),
  entity({
    entityId: "H10",
    side: 0,
    num: 10,
    name: "\u9646\u950B",
    age: 26,
    foot: "\u53F3\u811A",
    primaryPos: "\u4E2D\u950B",
    secondaryPos: "\u524D\u950B",
    marketValueM: 64,
    wageK: 155,
    archetypeId: "poacher_st",
    archetypeLabel: "\u53CD\u8D8A\u4F4D\u7981\u533A\u730E\u72D0",
    summary: "\u6B7B\u538B\u8D8A\u4F4D\u7EBF\u51B2\u8EAB\u540E\u7684\u7EAF\u7CB9\u5C04\u624B\uFF0C\u7CBE\u795E8\u5927\u5FC3\u810F\uFF0C\u9006\u98CE\u5C40\u6293\u673A\u4F1A\u80FD\u529B\u4F9D\u7136\u51B7\u9177\u3002",
    attributes: [8, 6, 7, 6, 8, 7, 9, 3, 8, 8, 9, 1],
    preferences: { xBall: -1, xRisk: 1, xFinish: 2, xRun: 2, xDefense: 0, xWidth: -2, xObey: 1, xTough: 1 },
    habit: "shoot",
    leading: "attack"
  }),
  entity({
    entityId: "H11",
    side: 0,
    num: 11,
    name: "\u6C5F\u8D8A",
    age: 25,
    foot: "\u53F3\u811A",
    primaryPos: "\u53F3\u8FB9\u950B",
    secondaryPos: "\u53F3\u524D\u536B",
    marketValueM: 50,
    wageK: 120,
    archetypeId: "touchline_winger",
    archetypeLabel: "\u62B1\u8FB9\u4F20\u4E2D\u5FEB\u9A6C",
    summary: "\u4E0E\u97E9\u9510\u76F8\u53CD\u7684\u56E2\u961F\u578B\u8FB9\u950B\uFF1A\u62B1\u6B7B\u8FB9\u7EBF\u62C9\u5F00\u6781\u5BBD\uFF0C\u4E0B\u5E95\u8D85\u8F66\u540E\u65E0\u79C1\u4F20\u4E2D\u4E0E\u5012\u4E09\u89D2\u5582\u997C\u3002",
    attributes: [9, 8, 8, 8, 7, 8, 6, 5, 5, 7, 4, 1],
    preferences: { xBall: 1, xRisk: 1, xFinish: -2, xRun: 2, xDefense: 0, xWidth: 2, xObey: 1, xTough: -1 },
    habit: "pass",
    leading: "spread"
  }),
  entity({
    entityId: "H12",
    side: 0,
    num: 12,
    name: "\u7530\u4F51",
    age: 27,
    foot: "\u53CC\u811A",
    primaryPos: "\u66FF\u8865\u524D\u950B",
    secondaryPos: "\u524D\u8170",
    marketValueM: 39,
    wageK: 92,
    archetypeId: "false_nine_st",
    archetypeLabel: "\u56DE\u64A4\u652F\u70B9\u4F2A\u4E5D",
    summary: "\u7CBE\u795E8\u3001\u670D\u4ECE+1\u7684\u6218\u672F\u652F\u70B9\uFF0C\u4E3B\u52A8\u56DE\u64A4\u4E24\u7EBF\u95F4\u505A\u5899\u5206\u7403\uFF0C\u4E13\u95E8\u6FC0\u6D3B\u8FB9\u8DEF\u5185\u5207\u624B\u3002",
    attributes: [7, 6, 8, 8, 9, 7, 7, 5, 8, 8, 7, 1],
    preferences: { xBall: -1, xRisk: 1, xFinish: -2, xRun: -2, xDefense: 0, xWidth: -1, xObey: 1, xTough: 0 },
    habit: "pass",
    leading: "spread"
  }),
  entity({
    entityId: "H13",
    side: 0,
    num: 13,
    name: "\u65B9\u5C79",
    age: 24,
    foot: "\u5DE6\u811A",
    primaryPos: "\u66FF\u8865\u4E2D\u573A",
    secondaryPos: "\u524D\u8170",
    marketValueM: 37,
    wageK: 88,
    archetypeId: "maverick_trequartista",
    archetypeLabel: "\u53E4\u5178\u76F4\u585E\u6D6A\u5B50",
    summary: "\u811A\u6CD5\u5996\u5B7D\u4F46\u504F\u81EA\u4E3B(\u22121)\u3001\u7CBE\u795E4\u7684\u6280\u672F\u578B\u7403\u5458\uFF0C\u987A\u98CE\u9001\u795E\u4ED9\u76F4\u585E\uFF0C\u9006\u98CE\u6613\u4F4E\u8FF7\u5931\u8BEF\u3002",
    attributes: [6, 7, 7, 9, 9, 8, 6, 3, 4, 4, 3, 1],
    preferences: { xBall: 1, xRisk: 2, xFinish: -1, xRun: 1, xDefense: -2, xWidth: -1, xObey: -1, xTough: -2 },
    habit: "dribble",
    leading: "attack"
  }),
  entity({
    entityId: "H14",
    side: 0,
    num: 14,
    name: "\u9B4F\u661F",
    age: 24,
    foot: "\u5DE6\u811A",
    primaryPos: "\u66FF\u8865\u8FB9\u950B",
    secondaryPos: "\u5DE6\u524D\u536B",
    marketValueM: 32,
    wageK: 78,
    archetypeId: "disciplined_wide_workhorse",
    archetypeLabel: "\u94C1\u5F8B\u4F20\u4E2D\u5DE5\u5175",
    summary: "\u670D\u4ECE\u6EE1\u6863(+2)\u4E14\u7CBE\u795E7\u7684\u8FB9\u8DEF\u94C1\u519B\uFF01\u97E9\u9510\u5FC3\u6001\u5D29\u76D8\u6216\u9700\u8981\u575A\u51B3\u4F20\u4E2D\u65F6\u7684\u6700\u4F73\u6551\u706B\u66FF\u8865\u3002",
    attributes: [9, 8, 9, 8, 7, 7, 5, 7, 6, 7, 4, 1],
    preferences: { xBall: -1, xRisk: 0, xFinish: -2, xRun: 1, xDefense: 2, xWidth: 2, xObey: 2, xTough: 1 },
    habit: "pass",
    leading: "spread"
  }),
  entity({
    entityId: "H15",
    side: 0,
    num: 15,
    name: "\u6881\u6CE2",
    age: 31,
    foot: "\u5DE6\u811A",
    primaryPos: "\u66FF\u8865\u540E\u536B",
    secondaryPos: "\u5DE6\u540E\u536B/\u4E2D\u536B",
    marketValueM: 26,
    wageK: 68,
    archetypeId: "lockdown_defender",
    archetypeLabel: "\u9501\u6B7B\u9632\u7EBF\u94C1\u95F8",
    summary: "\u670D\u4ECE\u6EE1\u6863(+2)\u4E14\u7CBE\u795E9\u7684\u94C1\u8840\u8001\u81E3\uFF0C\u7EDD\u5883\u4ECE\u4E0D\u624B\u8F6F\uFF0C\u5B88\u80DC\u5C40\u66FF\u6362\u5468\u542F\u7684\u5B9A\u6D77\u795E\u9488\u3002",
    attributes: [6, 4, 9, 5, 6, 3, 2, 9, 9, 9, 9, 1],
    preferences: { xBall: -2, xRisk: -2, xFinish: -2, xRun: -2, xDefense: -2, xWidth: 0, xObey: 2, xTough: 2 },
    habit: "pass",
    leading: "protect"
  }),
  entity({
    entityId: "H16",
    side: 0,
    num: 16,
    name: "\u82CF\u7267",
    age: 23,
    foot: "\u5DE6\u811A",
    primaryPos: "\u66FF\u8865\u95E8\u5C06",
    secondaryPos: "\u2014",
    marketValueM: 20,
    wageK: 52,
    archetypeId: "sweeper_gk",
    archetypeLabel: "\u6E05\u9053\u592B\u51FA\u7403\u95E8\u5C06",
    summary: "\u811A\u4E0B\u4F20\u63A7\u7EC6\u817B\u7684\u5E74\u8F7B\u95E8\u5C06\uFF0C\u504F\u7231\u77ED\u4F20\u540E\u573A\u53D1\u52A8\u8FDB\u653B\uFF0C\u7CBE\u795E6\u3002",
    attributes: [6, 4, 8, 8, 8, 3, 1, 3, 6, 6, 3, 8],
    preferences: { xBall: -2, xRisk: 1, xFinish: 0, xRun: 0, xDefense: 0, xWidth: 0, xObey: 1, xTough: -1 },
    habit: "pass",
    leading: "spread"
  })
], AWAY_ENTITIES = [
  entity({
    entityId: "A01",
    side: 1,
    num: 1,
    name: "\u9A6C\u514B\u65AF",
    age: 29,
    foot: "\u53F3\u811A",
    primaryPos: "\u95E8\u5C06",
    secondaryPos: "\u2014",
    marketValueM: 26,
    wageK: 70,
    archetypeId: "sweeper_gk",
    archetypeLabel: "\u51B7\u9759\u51FA\u7403\u95E8\u795E",
    summary: "\u7CBE\u795E8\u7684\u5927\u573A\u9762\u95E8\u795E\uFF0C\u64C5\u957F\u5FEB\u901F\u5730\u9762\u5206\u7403\u4E14\u9006\u98CE\u6781\u7A33\u3002",
    attributes: [5, 3, 8, 7, 7, 3, 1, 2, 7, 8, 3, 9],
    preferences: { xBall: -2, xRisk: 0, xFinish: 0, xRun: 0, xDefense: -1, xWidth: 0, xObey: 1, xTough: 0 },
    habit: "pass",
    leading: "protect"
  }),
  entity({
    entityId: "A02",
    side: 1,
    num: 2,
    name: "\u91CC\u5965",
    age: 27,
    foot: "\u5DE6\u811A",
    primaryPos: "\u5DE6\u540E\u536B",
    secondaryPos: "\u4E2D\u536B",
    marketValueM: 31,
    wageK: 78,
    archetypeId: "stay_back_fb",
    archetypeLabel: "\u7A33\u5065\u7559\u5B88\u8FB9\u536B",
    summary: "\u7AD9\u4F4D\u4E25\u8C28\u4E0D\u8D2A\u52A9\u653B\u7684\u9632\u5B88\u578B\u5DE6\u540E\u536B\uFF0C\u670D\u4ECE+1\u3001\u7CBE\u795E7\u3002",
    attributes: [7, 5, 8, 7, 7, 5, 3, 8, 7, 7, 6, 1],
    preferences: { xBall: -1, xRisk: -2, xFinish: -2, xRun: -2, xDefense: -1, xWidth: 0, xObey: 1, xTough: 1 },
    habit: "pass",
    leading: "protect"
  }),
  entity({
    entityId: "A03",
    side: 1,
    num: 3,
    name: "\u5361\u5C14",
    age: 30,
    foot: "\u53F3\u811A",
    primaryPos: "\u4E2D\u536B",
    secondaryPos: "\u2014",
    marketValueM: 43,
    wageK: 108,
    archetypeId: "stopper_cb",
    archetypeLabel: "\u91CD\u88C5\u9632\u7A7A\u94C1\u5854",
    summary: "\u6B63\u9762\u62E6\u622A\u4E0E\u9AD8\u7A7A\u7EDF\u6CBB\u529B\u6781\u5F3A\u7684\u94C1\u536B\uFF0C\u670D\u4ECE+2\u3001\u51F6\u72E0+2\u3001\u7CBE\u795E7\u3002",
    attributes: [4, 3, 8, 5, 5, 3, 2, 9, 9, 7, 9, 1],
    preferences: { xBall: -2, xRisk: -2, xFinish: -2, xRun: -2, xDefense: -2, xWidth: 0, xObey: 2, xTough: 2 },
    habit: "pass",
    leading: "protect"
  }),
  entity({
    entityId: "A04",
    side: 1,
    num: 4,
    name: "\u8BFA\u4E9A",
    age: 24,
    foot: "\u53F3\u811A",
    primaryPos: "\u4E2D\u536B",
    secondaryPos: "\u540E\u8170",
    marketValueM: 37,
    wageK: 90,
    archetypeId: "ball_playing_cb",
    archetypeLabel: "\u4E0A\u62A2\u51FA\u7403\u4E2D\u536B",
    summary: "\u559C\u6B22\u63D0\u524D\u4E0A\u62A2\u65AD\u7403\u5E76\u76F4\u4F20\u627E\u524D\u8170\u7684\u4FB5\u7565\u578B\u4E2D\u536B\uFF0C\u7CBE\u795E6\u3002",
    attributes: [6, 6, 8, 8, 7, 5, 3, 8, 8, 6, 7, 1],
    preferences: { xBall: -1, xRisk: 1, xFinish: -1, xRun: 0, xDefense: 2, xWidth: 0, xObey: 0, xTough: 1 },
    habit: "pass",
    leading: "attack"
  }),
  entity({
    entityId: "A05",
    side: 1,
    num: 5,
    name: "\u4F0A\u4E07",
    age: 25,
    foot: "\u53F3\u811A",
    primaryPos: "\u53F3\u540E\u536B",
    secondaryPos: "\u53F3\u7FFC\u536B",
    marketValueM: 35,
    wageK: 86,
    archetypeId: "marauding_wingback",
    archetypeLabel: "\u63D2\u4E0A\u52A9\u653B\u98DE\u7FFC",
    summary: "\u70ED\u8877\u6CBF\u53F3\u8DEF\u5957\u8FB9\u63D2\u4E0A\u4F20\u4E2D\u7684\u8FDB\u653B\u578B\u8FB9\u536B\uFF0C\u504F\u81EA\u4E3B(\u22121)\u3001\u7CBE\u795E4\u6613\u53D7\u632B\u3002",
    attributes: [8, 7, 9, 7, 6, 7, 4, 6, 7, 4, 5, 1],
    preferences: { xBall: 1, xRisk: 1, xFinish: -1, xRun: 2, xDefense: 1, xWidth: 2, xObey: -1, xTough: 0 },
    habit: "dribble",
    leading: "spread"
  }),
  entity({
    entityId: "A06",
    side: 1,
    num: 6,
    name: "\u4FDD\u7F57",
    age: 28,
    foot: "\u53F3\u811A",
    primaryPos: "\u540E\u8170",
    secondaryPos: "\u4E2D\u573A",
    marketValueM: 47,
    wageK: 118,
    archetypeId: "anchor_dm",
    archetypeLabel: "\u62D6\u540E\u5C4F\u969C\u94C1\u8170",
    summary: "\u5361\u4F20\u7403\u7EBF\u8DEF\u6781\u5176\u8001\u8FA3\u7684\u62D6\u540E\u5355\u540E\u8170\uFF0C\u670D\u4ECE+2\u3001\u7CBE\u795E9\u3002",
    attributes: [6, 4, 9, 8, 8, 5, 4, 8, 8, 9, 7, 1],
    preferences: { xBall: -2, xRisk: -1, xFinish: -2, xRun: -2, xDefense: -1, xWidth: -1, xObey: 2, xTough: 1 },
    habit: "pass",
    leading: "protect"
  }),
  entity({
    entityId: "A07",
    side: 1,
    num: 7,
    name: "\u83B1\u6602",
    age: 27,
    foot: "\u5DE6\u811A",
    primaryPos: "\u4E2D\u573A",
    secondaryPos: "\u524D\u8170",
    marketValueM: 56,
    wageK: 140,
    archetypeId: "deep_playmaker",
    archetypeLabel: "\u63A7\u573A\u7EC4\u7EC7\u5927\u5E08",
    summary: "\u5BF9\u624B\u7684\u4E2D\u573A\u53D1\u724C\u5668\uFF0C\u504F\u7231\u77ED\u4F20\u6E17\u900F\u4E0E\u808B\u90E8\u76F4\u585E\uFF0C\u670D\u4ECE+2\u3001\u7CBE\u795E8\u3002",
    attributes: [6, 6, 8, 9, 9, 7, 5, 6, 5, 8, 4, 1],
    preferences: { xBall: -2, xRisk: 1, xFinish: -2, xRun: -1, xDefense: 0, xWidth: -1, xObey: 2, xTough: -1 },
    habit: "pass",
    leading: "attack"
  }),
  entity({
    entityId: "A08",
    side: 1,
    num: 8,
    name: "\u4E39\u5C3C\u5C14",
    age: 25,
    foot: "\u53F3\u811A",
    primaryPos: "\u4E2D\u573A",
    secondaryPos: "\u53F3\u524D\u536B",
    marketValueM: 41,
    wageK: 98,
    archetypeId: "box_to_box_cm",
    archetypeLabel: "\u5168\u80FD\u7EDE\u6740B2B",
    summary: "\u5927\u8303\u56F4\u5954\u8DD1\u903C\u62A2\u5E76\u79EF\u6781\u524D\u63D2\u7981\u533A\u7684\u6D3B\u529B\u578B\u4E2D\u573A\uFF0C\u7CBE\u795E7\u3002",
    attributes: [8, 7, 9, 7, 7, 7, 7, 7, 7, 7, 5, 1],
    preferences: { xBall: 0, xRisk: 1, xFinish: 1, xRun: 2, xDefense: 2, xWidth: 0, xObey: 1, xTough: 1 },
    habit: "balanced",
    leading: "attack"
  }),
  entity({
    entityId: "A09",
    side: 1,
    num: 9,
    name: "\u57C3\u91CC\u514B",
    age: 24,
    foot: "\u5DE6\u811A",
    primaryPos: "\u5DE6\u8FB9\u950B",
    secondaryPos: "\u5DE6\u524D\u536B",
    marketValueM: 49,
    wageK: 120,
    archetypeId: "touchline_winger",
    archetypeLabel: "\u62B1\u8FB9\u7206\u7834\u98DE\u7FFC",
    summary: "\u6CBF\u5DE6\u8DEF\u5E95\u7EBF\u9AD8\u901F\u7A81\u7834\u4F20\u4E2D\u7684\u7EAF\u6B63\u8FB9\u950B\uFF0C\u4E13\u95E8\u5582\u517B\u7981\u533A\u9AD8\u4E2D\u950B\u3002",
    attributes: [9, 8, 8, 8, 7, 8, 6, 4, 5, 7, 4, 1],
    preferences: { xBall: 1, xRisk: 1, xFinish: -2, xRun: 2, xDefense: 0, xWidth: 2, xObey: 1, xTough: 0 },
    habit: "pass",
    leading: "spread"
  }),
  entity({
    entityId: "A10",
    side: 1,
    num: 10,
    name: "\u963F\u4F26",
    age: 28,
    foot: "\u53F3\u811A",
    primaryPos: "\u4E2D\u950B",
    secondaryPos: "\u2014",
    marketValueM: 61,
    wageK: 150,
    archetypeId: "target_poacher_st",
    archetypeLabel: "\u91CD\u9524\u652F\u70B9\u4E2D\u950B",
    summary: "\u5934\u7403\u4E0E\u5C04\u672F\u4FF1\u4F73\u7684\u7981\u533A\u9738\u4E3B\uFF0C\u7CBE\u795E7\u6297\u538B\u7A33\u5B9A\uFF0C\u95E8\u524D\u62A2\u70B9\u81F4\u547D\u3002",
    attributes: [7, 5, 7, 7, 8, 6, 9, 3, 9, 7, 9, 1],
    preferences: { xBall: -1, xRisk: 0, xFinish: 2, xRun: 1, xDefense: 0, xWidth: -2, xObey: 1, xTough: 1 },
    habit: "shoot",
    leading: "attack"
  }),
  entity({
    entityId: "A11",
    side: 1,
    num: 11,
    name: "\u5965\u65AF\u5361",
    age: 22,
    foot: "\u5DE6\u811A",
    primaryPos: "\u53F3\u8FB9\u950B",
    secondaryPos: "\u524D\u950B",
    marketValueM: 63,
    wageK: 152,
    archetypeId: "maverick_inside_fw",
    archetypeLabel: "\u9006\u8DB3\u5185\u5207\u91CD\u70AE",
    summary: "\u5BF9\u624B\u5934\u53F7\u523A\u5934(\u81EA\u4E3B\u22122)\u4E14\u7CBE\u795E4\uFF0C\u53F3\u8DEF\u5DE6\u811A\u6B7B\u6D3B\u5185\u5207\u515C\u5C04\uFF0C\u843D\u540E\u65F6\u6781\u6613\u5FC3\u6001\u5931\u8861\u6389\u72B6\u6001\u3002",
    attributes: [8, 9, 7, 6, 8, 9, 8, 3, 5, 4, 4, 1],
    preferences: { xBall: 2, xRisk: 2, xFinish: 2, xRun: 1, xDefense: -1, xWidth: -2, xObey: -2, xTough: 0 },
    habit: "shoot",
    leading: "attack"
  }),
  entity({
    entityId: "A12",
    side: 1,
    num: 12,
    name: "\u5362\u5361",
    age: 23,
    foot: "\u53F3\u811A",
    primaryPos: "\u66FF\u8865\u524D\u950B",
    secondaryPos: "\u8FB9\u950B",
    marketValueM: 38,
    wageK: 90,
    archetypeId: "poacher_st",
    archetypeLabel: "\u53CD\u51FB\u95EA\u7535\u5FEB\u9A6C",
    summary: "\u4E13\u6293\u9632\u7EBF\u8EAB\u540E\u7A7A\u5F53\u7684\u901F\u5EA6\u578B\u66FF\u8865\u6740\u624B\uFF0C\u7CBE\u795E6\u3002",
    attributes: [9, 8, 8, 6, 7, 7, 8, 3, 6, 6, 6, 1],
    preferences: { xBall: 1, xRisk: 1, xFinish: 2, xRun: 2, xDefense: 0, xWidth: 0, xObey: 0, xTough: 0 },
    habit: "shoot",
    leading: "attack"
  }),
  entity({
    entityId: "A13",
    side: 1,
    num: 13,
    name: "\u897F\u8499",
    age: 29,
    foot: "\u53F3\u811A",
    primaryPos: "\u66FF\u8865\u4E2D\u573A",
    secondaryPos: "\u540E\u8170",
    marketValueM: 33,
    wageK: 80,
    archetypeId: "deep_playmaker",
    archetypeLabel: "\u7A33\u5065\u63A7\u5C40\u4E2D\u573A",
    summary: "\u670D\u4ECE+2\u3001\u7CBE\u795E7\u7684\u63A7\u7403\u578B\u66FF\u8865\u4E2D\u573A\uFF0C\u64C5\u957F\u6162\u8282\u594F\u77ED\u4F20\u7A33\u4F4F\u9006\u5883\u3002",
    attributes: [6, 5, 8, 9, 8, 6, 5, 7, 6, 7, 5, 1],
    preferences: { xBall: -2, xRisk: -1, xFinish: -2, xRun: -2, xDefense: -1, xWidth: 0, xObey: 2, xTough: 0 },
    habit: "pass",
    leading: "protect"
  }),
  entity({
    entityId: "A14",
    side: 1,
    num: 14,
    name: "\u5C3C\u514B",
    age: 21,
    foot: "\u53F3\u811A",
    primaryPos: "\u66FF\u8865\u8FB9\u950B",
    secondaryPos: "\u53F3\u8FB9\u950B",
    marketValueM: 34,
    wageK: 82,
    archetypeId: "maverick_dribbler",
    archetypeLabel: "\u5355\u6311\u7A81\u7834\u5996\u661F",
    summary: "\u6781\u5EA6\u81EA\u4E3B(\u22122)\u4E14\u7CBE\u795E3\u7684\u5E74\u8F7B\u8FB9\u8DEF\u5947\u5175\uFF0C\u987A\u98CE\u8FC7\u4EBA\u5982\u9EBB\uFF0C\u53D7\u632B\u6781\u6613\u5D29\u76D8\u3002",
    attributes: [9, 9, 7, 5, 7, 9, 6, 3, 4, 3, 3, 1],
    preferences: { xBall: 2, xRisk: 2, xFinish: 1, xRun: 2, xDefense: -2, xWidth: 1, xObey: -2, xTough: -1 },
    habit: "dribble",
    leading: "attack"
  }),
  entity({
    entityId: "A15",
    side: 1,
    num: 15,
    name: "\u7EF4\u514B\u6258",
    age: 30,
    foot: "\u53F3\u811A",
    primaryPos: "\u66FF\u8865\u540E\u536B",
    secondaryPos: "\u4E2D\u536B",
    marketValueM: 25,
    wageK: 65,
    archetypeId: "stopper_cb",
    archetypeLabel: "\u94C1\u8840\u9632\u7EBF\u8001\u81E3",
    summary: "\u670D\u4ECE+2\u3001\u51F6\u72E0+2\u3001\u7CBE\u795E8\u7684\u66FF\u8865\u91CD\u578B\u540E\u536B\uFF0C\u4E13\u804C\u5C01\u5835\u4E0E\u89E3\u56F4\u3002",
    attributes: [5, 4, 9, 5, 6, 3, 2, 9, 9, 8, 9, 1],
    preferences: { xBall: -2, xRisk: -2, xFinish: -2, xRun: -2, xDefense: -2, xWidth: 0, xObey: 2, xTough: 2 },
    habit: "pass",
    leading: "protect"
  }),
  entity({
    entityId: "A16",
    side: 1,
    num: 16,
    name: "\u4E9A\u5386\u514B\u65AF",
    age: 26,
    foot: "\u53F3\u811A",
    primaryPos: "\u66FF\u8865\u95E8\u5C06",
    secondaryPos: "\u2014",
    marketValueM: 19,
    wageK: 50,
    archetypeId: "shot_stopper_gk",
    archetypeLabel: "\u7A33\u5065\u66FF\u8865\u95E8\u5C06",
    summary: "\u53D1\u6325\u7A33\u5B9A\u7684\u4F20\u7EDF\u95E8\u7EBF\u5B88\u95E8\u5458\uFF0C\u7CBE\u795E6\u3002",
    attributes: [6, 3, 8, 5, 6, 2, 1, 2, 7, 6, 3, 8],
    preferences: { xBall: -1, xRisk: -2, xFinish: 0, xRun: 0, xDefense: -1, xWidth: 0, xObey: 1, xTough: 0 },
    habit: "balanced",
    leading: "protect"
  })
], PLAYER_ENTITIES = Object.freeze([
  Object.freeze(HOME_ENTITIES),
  Object.freeze(AWAY_ENTITIES)
]);
var OBEY_BADGES = Object.freeze({
  2: Object.freeze({ level: "high", short: "\u670D\u4ECE+2\u2605", label: "\u7EAA\u5F8B +2\uFF08\u94C1\u5F8B\u670D\u4ECE\uFF09", detail: "92%\u6982\u7387\u542C\u4ECE\u5168\u961F\u6218\u672F\u5E76\u538B\u5236\u4E2A\u4EBA\u4E60\u60EF" }),
  1: Object.freeze({ level: "high", short: "\u670D\u4ECE+1", label: "\u7EAA\u5F8B +1\uFF08\u504F\u670D\u4ECE\uFF09", detail: "75%\u6982\u7387\u542C\u4ECE\u5168\u961F\u6218\u672F\u5B89\u6392" }),
  0: Object.freeze({ level: "mid", short: "\u7EAA\u5F8B0", label: "\u7EAA\u5F8B 0\uFF08\u5E73\u8861\uFF09", detail: "55%\u6982\u7387\u54CD\u5E94\u5168\u961F\u6218\u672F\uFF0C\u517C\u987E\u81EA\u8EAB\u7403\u98CE" }),
  "-1": Object.freeze({ level: "low", short: "\u81EA\u4E3B-1", label: "\u7EAA\u5F8B \u22121\uFF08\u504F\u81EA\u4E3B\uFF09", detail: "\u4EC535%\u6982\u7387\u542C\u4EE4\uFF0C\u591A\u6570\u56DE\u5408\u6309\u4E2A\u4EBA\u504F\u597D\u8E22" }),
  "-2": Object.freeze({ level: "low", short: "\u523A\u5934-2\u26A0", label: "\u7EAA\u5F8B \u22122\uFF08\u6211\u884C\u6211\u7D20\uFF09", detail: "\u4EC515%\u6982\u7387\u542C\u4EE4\uFF0C\u6781\u5C11\u7406\u4F1A\u5168\u961F\u6218\u672F\u6307\u4EE4" })
});
var AXIS_PHRASES = Object.freeze({
  xWidth: { neg: "\u5185\u6536\u808B\u90E8", pos: "\u62B1\u7D27\u8FB9\u7EBF" },
  xRun: { neg: "\u56DE\u64A4/\u7559\u5B88", pos: "\u524D\u63D2\u51B2\u523A" },
  xBall: { neg: "\u4E00\u811A\u51FA\u7403", pos: "\u7C98\u7403\u76D8\u5E26" },
  xFinish: { neg: "\u65E0\u79C1\u505A\u7403", pos: "\u679C\u65AD\u653B\u95E8" },
  xDefense: { neg: "\u843D\u4F4D\u4FDD\u62A4", pos: "\u8D34\u8EAB\u903C\u62A2" },
  xRisk: { neg: "\u7A33\u59A5\u5B89\u5168", pos: "\u5192\u9669\u7A7F\u900F" },
  xTough: { neg: "\u8C28\u614E\u7AD9\u62A2", pos: "\u51F6\u72E0\u653E\u94F2" }
});

// src/game/competition/roster.js
var mentalById = new Map([
  [8, 5, 9, 6, 5, 10, 8, 7, 7, 8, 4, 8, 8, 8, 9, 6],
  [6, 6, 8, 5, 6, 7, 6, 6, 3, 7, 6, 5, 3, 2, 8, 6],
  [7, 4, 9, 6, 7, 8, 7, 6, 4, 7, 7, 7, 4, 7, 10, 6],
  [9, 7, 8, 6, 5, 9, 8, 7, 7, 9, 4, 7, 8, 4, 8, 7],
  [7, 4, 7, 5, 4, 6, 8, 6, 6, 7, 3, 7, 7, 6, 7, 5],
  [7, 7, 8, 6, 7, 7, 8, 7, 4, 7, 7, 6, 4, 3, 9, 6],
  [7, 5, 9, 6, 7, 8, 9, 7, 4, 8, 7, 8, 4, 8, 8, 6],
  [7, 6, 7, 5, 4, 8, 6, 6, 6, 7, 3, 5, 7, 2, 7, 6]
].flatMap((team2, i) => team2.map((m, j) => ["club-" + (i + 2) + "-" + (j + 1), m]))), surnames = "\u9648\u6797\u5434\u8BB8\u53F6\u5468\u5510\u5F90\u9646\u59DA\u6C88\u8521\u65B9\u8D75\u6881\u90D1", given = ["\u5609\u5B81", "\u666F\u884C", "\u4E00\u5E06", "\u8FDC\u822A", "\u660E\u5DDD", "\u601D\u9F50", "\u7ACB\u8A00", "\u77E5\u8FDC", "\u4E91\u821F", "\u5929\u6717", "\u6E05\u626C", "\u661F\u91CE", "\u5955\u8FB0", "\u4EA6\u98DE", "\u677E\u6D9B", "\u5357\u5C71"];
function clubPlayer(club2, num) {
  let src = PLAYER_ENTITIES[(club2 + Math.floor(club2 / 2) * (num % 2)) % 2][num - 1];
  if (club2 < 2) return src;
  let attributes2 = src.attributes.map((v, i) => Math.min(10, Math.max(1, v + (club2 * 7 + num * 3 + i * 5 + Math.floor(i * num / 3)) % 3 - 1))), entityId = "club-" + club2 + "-" + num;
  attributes2[9] = mentalById.get(entityId) ?? attributes2[9];
  let summary = src.archetypeLabel + "\uFF0C\u7CBE\u795E" + attributes2[9] + "\u3002";
  return { ...src, entityId, summary, name: surnames[(num - 1 + club2) % 16] + given[(num - 1 + club2 * 3) % 16], attributes: attributes2 };
}

// src/game/config/pitch.default.js
var PITCH = Object.freeze({ columns: 21, rows: 13, width: 116.052631578947, height: 80.3636363636364 }), PITCH_COLS = PITCH.columns, PITCH_ROWS = PITCH.rows, PITCH_CW = PITCH.width / PITCH_COLS, PITCH_CH = PITCH.height / PITCH_ROWS;

// src/game/fitness.js
var full = Object.freeze({ speed: 1, high: 1, attack: 1, defence: 1 });

// src/game/coach/policy.js
var clubs = [[2, 3], [1, 4], [2, 1], [0, 2], [1, 0], [2, 5], [0, 1], [1, 2], [1, 3], [0, 4]];
function profile(club2) {
  let [level, style] = clubs[club2] || [2, 0];
  return { level, style };
}

// src/game/competition/world.js
var id = () => globalThis.crypto?.randomUUID?.() ?? Date.now().toString(36) + "-" + Math.floor(performance.now() * 1e3), keep = (n) => n === 1 || n === 16;
function seeded(seed) {
  let v = seed >>> 0;
  return () => (v = Math.imul(v, 1664525) + 1013904223 >>> 0) / 4294967296;
}
var surnames2 = "\u9676\u9B4F\u79E6\u6F58\u5510\u9AD8\u718A\u66F9\u8BB8\u59DC", given2 = ["\u68EE", "\u6D69\u6668", "\u6CFD", "\u6E05\u6E90", "\u5B50\u8C26", "\u5F66\u9716", "\u665F"], personId = (s2, club2, num) => s2.world.clubs[club2].shirts[Number(num) - 1], member = (s2, club2, num) => s2.world.people[personId(s2, club2, num)], age = (person, season) => 2025 + season - Number(person.born.slice(0, 4));
function strength(s2, club2) {
  let slots2 = s2.world.clubs[club2].shirts, rank = (goalie) => slots2.flatMap((id2, i) => {
    if (keep(i + 1) !== goalie) return [];
    let a = s2.world.people[id2].attributes;
    return [goalie ? a[11] * 10 : a.slice(0, 9).reduce((v, x) => v + x, 0) + a[10]];
  }).sort((a, b) => b - a);
  return rank(!0)[0] + rank(!1).slice(0, 10).reduce((a, b) => a + b, 0);
}
function buildWorld(names2, club2, { coach = "\u6797\u6559\u7EC3", seed = 12345, mode = "classic", worldId = id() } = {}) {
  let rng2 = seeded(seed), people = {}, contracts = {}, clubs2 = [], random2 = mode === "random", levels2 = [-1, 0, 0, -1, 1, 0, 1, -1, 0, 1];
  if (random2) for (let i = 9; i; i--) {
    let j = Math.floor(rng2() * (i + 1));
    [levels2[i], levels2[j]] = [levels2[j], levels2[i]];
  }
  for (let c = 0; c < names2.length; c++) {
    let boss = "coach-" + c, shirts = [];
    people[boss] = { id: boss, job: "coach", name: c === club2 ? coach.trim().slice(0, 18) || "\u6797\u6559\u7EC3" : ["\u987E\u950B", "\u848B\u6850", "\u9646\u5B81", "\u6C88\u6BC5", "\u90B1\u96E8", "\u5E84\u94ED", "\u5B8B\u51E1", "\u90ED\u777F", "\u6C6A\u6D69", "\u65B9\u54F2"][c], born: 1980 - c + "-01-01", nationality: "\u4E2D\u56FD", profile: profile(c), human: c === club2 }, contracts[boss] = { club: c, wageK: 0, job: "coach" };
    let team2 = { id: c, name: names2[c], boss, shirts, balance: 3e4, ledger: [], staff: [], target: 5, operations: "normal" };
    clubs2.push(team2);
    for (let n = 1; n <= 18; n++) {
      let reserve = n > 16, src = clubPlayer(c, reserve ? [2, 4][n - 17] : n), { side, num, wageK, age: years4, ...raw } = src, uid = reserve ? "reserve-" + c + "-" + n : src.entityId, attributes2 = src.attributes.map((x, i) => {
        if (i === 9) return x;
        let variation = random2 ? levels2[c] + Math.floor(rng2() * 3) - 1 : 0;
        return Math.max(1, Math.min(10, x + variation - (reserve ? 1 : 0)));
      }), birth = 2026 - (reserve ? 18 + (n + c) % 4 : years4);
      people[uid] = {
        ...raw,
        id: uid,
        entityId: uid,
        job: "player",
        born: birth + "-01-01",
        nationality: "\u4E2D\u56FD",
        attributes: attributes2,
        preferences: { ...src.preferences },
        tendency: { ...src.tendency },
        portrait: [c % 2, num],
        name: reserve ? surnames2[c] + given2[n - 17] : src.name
      }, contracts[uid] = { club: c, wageK: reserve ? Math.round(wageK * 0.4) : wageK, job: "player" }, shirts.push(uid);
    }
  }
  return { id: worldId, mode, seed, people, contracts, clubs: clubs2, managerId: clubs2[club2].boss };
}
function exchange(s2, c, n, d, m) {
  if (![c, d].every((x) => Number.isInteger(x) && x >= 0 && x < 10) || ![n, m].every((x) => Number.isInteger(x) && x >= 1 && x <= 18) || keep(n) !== keep(m) || c === d && n === m) return !1;
  let a = personId(s2, c, n), b = personId(s2, d, m), { clubs: clubs2, contracts } = s2.world;
  return clubs2[c].shirts[n - 1] = b, clubs2[d].shirts[m - 1] = a, c !== d && (contracts[a].club = d, contracts[b].club = c), c === d && c === s2.club && n <= 16 && m <= 16 && (s2.plan.starters = s2.plan.starters.map((k) => k === n ? m : k === m ? n : k)), !0;
}
function validateWorld(s2) {
  let { clubs: clubs2, people, contracts, managerId } = s2.world, known = /* @__PURE__ */ new Set();
  if (clubs2.length !== 10 || clubs2[s2.club]?.boss !== managerId || !people[managerId]?.human) throw Error("\u6267\u6559\u5173\u7CFB\u65E0\u6548");
  for (let [i, t] of clubs2.entries()) {
    if (t.id !== i || t.shirts.length !== 18 || !Number.isFinite(t.balance)) throw Error("\u7403\u961F\u8D44\u6599\u65E0\u6548");
    for (let [j, uid] of [t.boss, ...t.shirts].entries()) {
      let p = people[uid], contract = contracts[uid];
      if (!p || p.id !== uid || known.has(uid) || contract?.club !== i || p.job !== (j ? "player" : "coach") || typeof p.name != "string") throw Error("\u4EBA\u5458\u6216\u5408\u540C\u51B2\u7A81");
      if (j && (p.attributes?.length !== 12 || p.attributes.some((v) => !Number.isFinite(v) || v < 1 || v > 10) || !p.preferences || !Number.isFinite(contract.wageK))) throw Error("\u7403\u5458\u8D44\u6599\u65E0\u6548");
      known.add(uid);
    }
  }
  return !0;
}

// src/game/competition/talent.js
var clamp = (x, lo, hi) => Math.max(lo, Math.min(hi, x));
var skills = ["\u8DD1\u52A8", "\u5E26\u7403", "\u4F53\u80FD", "\u4F20\u7403", "\u505C\u7403", "\u76D8\u5E26", "\u5C04\u95E8", "\u62A2\u65AD", "\u8EAB\u4F53", "\u7CBE\u795E", "\u5934\u7403", "\u5B88\u95E8"], keys = [[11, 11, 11, 11, 11, 4, 3, 8], [7, 8, 0, 7, 10, 3, 2, 4], [3, 4, 0, 5, 7, 3, 2, 1], [6, 1, 5, 4, 0, 6, 10, 2]], group = (p) => /门将/.test(p.primaryPos) ? 0 : /卫/.test(p.primaryPos) ? 1 : /锋/.test(p.primaryPos) ? 3 : 2, rating = (p) => Math.round(keys[group(p)].reduce((a, i) => a + p.attributes[i], 0) * 10 / 8), years = (s2, p) => age(p, s2.season), club = (s2, n = s2.club) => s2.world.clubs[n];
function hash(str) {
  let v = 2166136261;
  for (let i = 0; i < str.length; i++) v = Math.imul(v ^ str.charCodeAt(i), 16777619);
  return v >>> 0;
}
function random(s2, key3) {
  return seeded(hash(s2.world.seed + "/" + s2.season + "/" + key3));
}
function note(s2, code, title, body, choices = null, meta = {}) {
  s2.inbox.some((m) => m.id === code) || s2.inbox.unshift({ day: s2.day, id: code, title, body, choices, read: !1, ...meta });
}
function pay(t, day, reason, amount) {
  if (!Number.isInteger(amount)) throw Error("\u65E0\u6548\u91D1\u989D");
  t.balance += amount, t.ledger.push({ day, reason, amount });
}
function eventLog(s2, c, what, uid, detail) {
  s2.news.unshift({ day: s2.day, c, what, uid, detail, name: s2.world.people[uid]?.name || "" });
}
var familyNames = "\u5F20\u987E\u6797\u9AD8\u5468\u5B59\u8303\u8D3A\u674E\u8D75\u6C60\u8C37\u79E6\u6C5F\u5ED6\u675C\u5F90\u4EFB\u5B89\u83AB\u9646\u7A0B\u66F9\u9648\u6BB5\u59DA\u795D\u738B\u8C2D\u66FE\u5434\u5085\u5B8B\u6768\u9C81\u91D1\u5F6D\u6613\u8BB8\u53EF\u767D\u84DD\u9B4F\u4F59\u7B80\u90D1\u8C22\u8463\u848B\u9ECE", first = "\u4E91\u8FDC\u660E\u7ECD\u601D\u666F\u542F\u5B89\u5B81\u6587\u81F4\u8F69\u4E88\u5B8F\u535A\u677E\u4E4B\u5176\u6E05\u5BB6\u4EA6\u4E00\u6D69\u8FB0\u5353\u661F\u4EF2\u65ED\u4FEE\u5174\u6B63\u5982\u9526\u5BD2\u65B9\u9756\u54F2\u7ACB\u9A8F\u6210\u77E5\u4FCA", final = "\u98DE\u8FDC\u6D0B\u5B81\u6D77\u8BDA\u5C27\u822A\u6587\u5E06\u626C\u9633\u8D85\u5CA9\u677E\u4F26\u98CE\u6668\u4E91\u8F69\u4E1C\u5DDD\u9510\u7EF4\u6E05\u4E50\u6D32\u91CE\u6052\u5149\u6CFD\u8F89\u8302\u7FF0\u7136\u660A\u5143\u6850\u9716\u5EF7", roster = (s2, c = s2.club) => club(s2, c).shirts.map((id2) => s2.world.people[id2]), pair = (a, b) => [a, b].sort().join("/"), bond = (s2, a, b) => s2.world.bonds[pair(a, b)] ?? 50, friends = (s2, id2, c = s2.club) => roster(s2, c).filter((p) => p.id !== id2 && bond(s2, id2, p.id) >= 65), ambition = (p) => ["\u770B\u91CD\u6536\u5165", "\u504F\u5411\u6536\u5165", "\u517C\u987E\u4E24\u8005", "\u504F\u5411\u4E89\u51A0", "\u6E34\u671B\u4E89\u51A0"][p.aim], talentNames = { 11: "\u95E8\u7EBF\u53CD\u5E94", 7: "\u62A2\u65AD\u597D\u624B", 3: "\u7CBE\u51C6\u8F93\u9001", 6: "\u51B7\u9759\u7EC8\u7ED3", 10: "\u5236\u7A7A\u4E13\u5BB6", 5: "\u76D8\u5E26\u80FD\u624B", 4: "\u505C\u7403\u4E13\u5BB6", 8: "\u5BF9\u6297\u9AD8\u624B" }, retireAge = (p) => 34 + hash(p.id) % 4 + (group(p) === 0 ? 2 : 0), retiring = (s2, p) => years(s2, p) >= retireAge(p), price = (s2, p) => clamp(Math.round(((rating(p) - 30) ** 2 * 2.3 + 95 * Math.max(0, 26 - years(s2, p)) - 150 * Math.max(0, years(s2, p) - 28)) / 10) * 10, 450, 12e3), fairWage = (s2, p) => clamp(Math.round(49 + (rating(p) - 53) * 2.1 + 4 * (2 - p.aim) - Math.max(0, years(s2, p) - 29) * 2), 25, 150);
function memory(s2, id2, detail, peer = null) {
  let p = s2.world.people[id2];
  p && (p.life ??= []).push([s2.season, s2.day, detail, peer]);
}
function link(s2, a, b, delta, reason) {
  if (!reason || a === b || !s2.world.people[a] || !s2.world.people[b]) throw Error("\u4EBA\u7269\u4E8B\u4EF6\u65E0\u6548");
  let before = bond(s2, a, b), now = clamp(before + delta, 0, 100);
  s2.world.bonds[pair(a, b)] = now;
  for (let [x, y] of [[a, b], [b, a]]) memory(s2, x, reason + " \xB7 \u4E0E" + s2.world.people[y].name + "\u7684\u5173\u7CFB " + before + " \u2192 " + now, y);
  return now;
}
function signature(p) {
  return [[11, 4], [7, 8, 10], [3, 5, 4], [6, 10, 5]][group(p)].find((i) => p.attributes[i] < 10) ?? null;
}
function initPlayer(s2, p, c, i) {
  let seed = hash(p.id + "/" + s2.world.seed), contract = s2.world.contracts[p.id];
  p.aim ??= seed % 5, p.life ??= [], p.special ??= hash("star" + seed) % 9 === 0 ? signature(p) : null, contract.since ??= c == null ? s2.season : s2.season - Math.min(Math.max(0, years(s2, p) - 18), seed % 7), contract.until ??= s2.season + seed % 3;
}
function scout(s2, g, kind = "market", bonus = 0) {
  let world = s2.world, n = ++world.sequence, rng2 = random(s2, kind + "/" + n), y = kind === "draft", num = [[1, 16], [2, 3, 4, 5, 15], [6, 7, 8, 13], [9, 10, 11, 12, 14]][g], pick2 = (a) => a[Math.floor(rng2() * a.length)], base = clubPlayer(Math.floor(rng2() * 10), pick2(num)), ageNow = y ? 17 + Math.floor(rng2() * 3) : 20 + Math.floor(rng2() * 11), name;
  do
    name = pick2(familyNames) + pick2(first) + pick2(final);
  while (Object.values(world.people).some((p2) => p2.name === name));
  let id2 = "gen-" + n, attrs = base.attributes.map((x, i) => clamp(i === 9 ? x + pick2([-1, 0, 0, 1]) : x + pick2([-1, -1, 0, 0, 1]) - (y ? 1 : 0) + (rng2() < bonus * 0.1 ? 1 : 0), 1, 10)), style = Object.fromEntries(Object.entries(base.preferences).map(([k, x]) => [k, clamp(x + pick2([-1, 0, 0, 1]), -2, 2)])), p = {
    ...base,
    id: id2,
    entityId: id2,
    job: "player",
    name,
    born: 2025 + s2.season - ageNow + "-01-01",
    nationality: "\u4E2D\u56FD",
    attributes: attrs,
    preferences: style,
    portrait: [pick2([0, 1]), pick2(num)],
    aim: Math.floor(rng2() * 5)
  };
  return p.primaryPos = p.primaryPos.replace("\u66FF\u8865", ""), delete p.side, delete p.num, delete p.age, delete p.wageK, p.tendency = { ...p.tendency, coachability: [0.15, 0.35, 0.55, 0.75, 0.92][style.xObey + 2] }, world.people[id2] = p, world.contracts[id2] = { club: null, job: "player", wageK: y ? 22 : fairWage(s2, p), until: s2.season }, initPlayer(s2, p, null, 0), p;
}
function breakthrough(s2, p, c, why, force = !1) {
  if (p.breakYear === s2.season || !why) return !1;
  let rng2 = random(s2, "turn/" + p.id + "/" + why), peak = 19 + hash("bloom/" + p.id) % 7, chance = (Math.abs(years(s2, p) - peak) <= 2 ? 0.64 : years(s2, p) < 29 ? 0.29 : 0.1) + club(s2, c).staff[2].level * 0.025;
  if (!force && rng2() > chance) return !1;
  let detail, item = signature(p);
  if (p.special == null && item != null && rng2() < 0.28)
    p.special = item, detail = "\u9886\u609F\u300C" + talentNames[item] + "\u300D";
  else {
    let options = keys[group(p)].filter((i2) => p.attributes[i2] < (p.special === i2 ? 9 : 10));
    if (!options.length) return !1;
    let i = options[Math.floor(rng2() * options.length)];
    p.attributes[i]++, detail = skills[i] + "\u63D0\u5347\u5230 " + p.attributes[i];
  }
  return p.breakYear = s2.season, memory(s2, p.id, why + "\uFF0C" + detail), eventLog(s2, c, "\u7A81\u7834", p.id, why + "\uFF0C" + detail), c === s2.club && note(s2, "break-" + p.id, p.name + " \xB7 " + detail, why + "\u3002" + (p.special != null ? "\u62DB\u724C\u6280\u80FD\u5728\u4E0A\u573A\u65F6\u751F\u6548\u3002" : ""), null, { uid: p.id }), !0;
}
function release(s2, p, retired = !1) {
  let a = s2.world.contracts[p.id];
  retired ? (p.job = "retired", p.retired = s2.season, delete s2.world.contracts[p.id]) : (a.club = null, a.until = s2.season, s2.world.free.includes(p.id) || s2.world.free.push(p.id));
}
function sign(s2, c, n, p, salary, term = 2) {
  club(s2, c).shirts[n - 1] = p.id, s2.world.contracts[p.id] = { job: "player", club: c, wageK: salary, until: s2.season + term - 1, since: s2.season }, s2.world.free = s2.world.free.filter((k) => k !== p.id);
}
function cleanPool(s2) {
  let w = s2.world, valid = w.free.filter((id2) => !retiring(s2, w.people[id2])).slice(-64);
  for (let id2 of w.free) if (!valid.includes(id2)) {
    let p = w.people[id2];
    (p.life.length || p.debut) && (w.alumni[id2] = { name: p.name, position: p.primaryPos, portrait: p.portrait, life: p.life, retired: retiring(s2, p) ? s2.season : null }), delete w.people[id2], delete w.contracts[id2];
  }
  w.free = valid;
}

// src/game/competition/people.js
var staffRoles = [["\u52A9\u6559", "\u63D0\u4F9B\u9002\u5408\u672C\u8F6E\u7684\u9996\u53D1\u5EFA\u8BAE\uFF0C\u6C34\u5E73\u8D8A\u9AD8\u8D8A\u80FD\u517C\u987E\u4F53\u80FD\u548C\u4F4D\u7F6E"], ["\u7403\u63A2", "\u63D0\u4F9B\u66F4\u591A\u7B26\u5408\u7403\u961F\u9700\u8981\u7684\u5F15\u63F4\u5EFA\u8BAE"], ["\u57F9\u517B\u5E08", "\u91CD\u8981\u7ECF\u5386\u66F4\u5BB9\u6613\u5E26\u6765\u7A81\u7834"], ["\u961F\u533B", "\u75B2\u60EB\u7403\u5458\u66F4\u5BB9\u6613\u5728\u4F11\u6574\u4E8B\u4EF6\u4E2D\u6062\u590D"], ["\u4F53\u80FD\u6559\u7EC3", "\u964D\u4F4E\u8FDE\u7EED\u4F5C\u6218\u540E\u51FA\u73B0\u989D\u5916\u75B2\u52B3\u7684\u98CE\u9669"]];
function staffMember(s2, c, i, level) {
  let id2 = "staff-" + c + "-" + i + "-" + s2.season + "-" + (s2.requests?.length || 0), h = hash(id2 + s2.world.seed), names2 = new Set(Object.values(s2.world.people).map((p2) => p2.name)), name;
  for (let n = 0; !name || names2.has(name); n++) {
    let k = h + n;
    name = "\u5F90\u5415\u5434\u6BB7\u8C22\u90D1\u9648\u7AE5\u9A6C\u5218\u675C\u94B1\u6C88\u5468\u9F50"[k % 15] + ["\u7ACB", "\u96E8\u65B0", "\u97E6", "\u742A", "\u5EB7", "\u821F", "\u6BC5", "\u5929\u5B87", "\u96E8", "\u4E50", "\u598D", "\u5411\u5317", "\u5C0F\u677E"][Math.floor(k / 15) % 13] + (n >= 195 ? String(n) : "");
  }
  let p = { id: id2, name, level, role: i, job: "staff" };
  return s2.world.people[id2] = p, p;
}
function setup(s2, t) {
  t.staff.length || (t.staff = staffRoles.map((_, i) => staffMember(s2, t.id, i, 2 + hash(t.id + "s" + i + s2.world.seed) % 3))), t.staff = t.staff.map((m, i) => {
    let current = s2.world.people[m.id];
    if (s2.season === 1 || current.retained === s2.season - 1 || random(s2, "staff-turn/" + m.id)() > 0.17) return current;
    let next2 = staffMember(s2, t.id, i, clamp(current.level + hash(m.id) % 3 - 1, 1, 10));
    return current.job = "former", eventLog(s2, t.id, "\u804C\u5458", next2.id, staffRoles[i][0] + " " + current.name + " \u5408\u7EA6\u5230\u671F\uFF0C\u7531" + next2.name + "\u63A5\u4EFB"), next2;
  }), t.budget = clamp(Math.floor(t.balance * 0.36), 0, 15e3), t.spent = 0;
}
function stay(s2, p, c) {
  let t = club(s2, c), a = s2.world.contracts[p.id], tenure = s2.season - a.since, close = friends(s2, p.id, c).length, relation = bond(s2, p.id, t.boss), appeal = (5 - t.target) * (p.aim - 2) * 0.022;
  return { tenure, close, relation, chance: clamp(0.65 + 0.04 * Math.min(6, tenure) + 0.07 * close + 6e-3 * (relation - 50) + appeal, 0.12, 0.98) };
}
function teamCare(s2, c, ids) {
  for (let id2 of ids) {
    let p = s2.world.people[id2];
    !p || p.debut || (p.debut = s2.season, memory(s2, id2, "\u9996\u6B21\u4EE3\u8868" + club(s2, c).name + "\u51FA\u6218\u672C\u751F\u6DAF\u7684\u6B63\u5F0F\u6BD4\u8D5B"));
  }
}
function seasonEnd(s2, rows3) {
  let all = s2.world.clubs;
  for (let [i, r] of rows3.entries()) {
    let t = all[r.club];
    if (t.id === s2.club || i + 1 < t.target + 3) continue;
    let old = s2.world.people[t.boss];
    if (random(s2, "dismiss" + r.club)() > 0.55) continue;
    let id2 = "coach-" + s2.season + "-" + t.id + "-new", rng2 = random(s2, id2), name = "\u5ED6\u6B27\u96F7\u6881\u9646\u6D2A\u5EB7\u4E01\u7530\u718A"[t.id] + ["\u77E5\u884C", "\u4E50\u5B89", "\u5B63\u5E73", "\u5C11\u950B", "\u5353", "\u7693", "\u6EE8", "\u65B0\u5B87"][Math.floor(rng2() * 8)], profile3 = { ...old.profile, style: (old.profile.style + 1 + Math.floor(rng2() * 5)) % 6 };
    s2.world.people[id2] = { ...old, id: id2, name, born: 1984 + s2.season + "-01-01", profile: profile3 }, s2.world.contracts[id2] = { ...s2.world.contracts[t.boss] }, old.job = "retired", delete s2.world.contracts[t.boss], t.boss = id2, s2.world.changes.push({ season: s2.season, c: t.id, prior: old.id, name: old.name, detail: t.name + " \u7531" + name + "\u63A5\u66FF" + old.name }), s2.world.changes = s2.world.changes.slice(-30), eventLog(s2, t.id, "\u6362\u5E05", null, "\u8054\u8D5B\u7B2C " + (i + 1) + " \u540D\uFF0C" + name + " \u63A5\u66FF " + old.name);
  }
}

// src/game/competition/honours.js
var events = {
  cup: ["\u676F\u8D5B\u51A0\u519B", 3],
  champ: ["\u8054\u8D5B\u51A0\u519B", 5],
  double: ["\u53CC\u51A0\u738B", 5],
  dark: ["\u5E26\u9886\u5F31\u961F\u593A\u51A0", 10],
  unbeaten: ["\u4E0D\u8D25\u593A\u51A0", 10],
  turnaround: ["\u53F2\u8BD7\u7EA7\u9006\u8F6C", 5],
  recovery: ["\u8D70\u51FA\u5371\u673A", 5],
  dressingRoom: ["\u5316\u89E3\u66F4\u8863\u5BA4\u5371\u673A", 3],
  worldClass: ["\u57F9\u517B\u51FA\u4E16\u754C\u7EA7\u7403\u5458", 5],
  best: ["\u5E74\u5EA6\u6700\u4F73\u6559\u7EC3", 5]
}, fmt = (n) => (n / 10).toFixed(1);
function initCoach(previous) {
  return {
    prestige: 30,
    ...previous,
    awards: (previous?.awards || []).map((a) => ({ ...a })),
    journal: (previous?.journal || []).map((e) => ({ ...e }))
  };
}
function remember(s2, id2, detail = "", fixture = "") {
  if (!Object.hasOwn(events, id2)) throw Error("\u672A\u77E5\u7684\u6559\u7EC3\u4E8B\u4EF6");
  let { manager: c, season } = s2;
  if (c.journal.some((e) => e.season === season && e.id === id2 && e.fixture === fixture)) return !1;
  let first2 = !c.awards.some((a) => a.id === id2);
  if (c.journal.push({ season, id: id2, detail, fixture, first: first2 }), first2) {
    let amount = Math.min(100 - c.prestige, events[id2][1]);
    c.prestige += amount, c.awards.push({ season, id: id2, amount, choice: "prestige" });
  }
  return !0;
}
var powerRank = (s2, club2) => 1 + s2.strength.filter((x) => x > s2.strength[club2]).length;
function coachOfYear(s2, rows3) {
  return rows3.slice(0, 3).map((r, i) => ({ club: r.club, gain: powerRank(s2, r.club) - i - 1 })).reduce((best, r) => r.gain > best.gain ? r : best).club;
}

// src/game/competition/director.js
function beginCareer(s2, previous) {
  let w = s2.world;
  s2.career63 = !0, w.free ??= [], w.bonds ??= {}, w.changes ??= [], w.sequence ??= 0, w.alumni ??= {}, w.parallel ??= !0, s2.requests = [], s2.arcs = [], s2.news = [], s2.points = s2.allowance = s2.manager.prestige;
  let holes = [];
  for (let t of w.clubs) {
    let c = t.id, missing = [];
    holes.push(missing), setup(s2, t);
    let team2 = roster(s2, c);
    for (let [i, p] of team2.entries()) {
      let n = i + 1, a = w.contracts[p.id];
      if (!previous) {
        initPlayer(s2, p, c, n), n > 16 && missing.push(n);
        continue;
      }
      let rng2 = random(s2, "contract/" + p.id);
      if (a.leaveAtEnd === !0 || retiring(s2, p) || a.until < s2.season && rng2() > stay(s2, p, c).chance) {
        missing.push(n);
        continue;
      }
      if (a.until < s2.season && (a.until = s2.season + 1, a.wageK = fairWage(s2, p), memory(s2, p.id, "\u4E0E" + t.name + "\u7EED\u7EA6\u4E24\u5E74")), years(s2, p) >= 32 && rng2() < 0.56) {
        let j = [0, 1, 2, 8].filter((k) => p.attributes[k] > 1)[0];
        j != null && (p.attributes[j]--, memory(s2, p.id, "\u5C81\u6708\u7559\u4E0B\u75D5\u8FF9\uFF0C" + skills[j] + "\u964D\u5230 " + p.attributes[j]));
      }
    }
    if (!previous) for (let [i, j] of [[8, 9], [1, 2], [6, 10], [5, 8]]) link(s2, team2[i].id, team2[j].id, 16 + hash(team2[i].id) % 8, "\u66FE\u4E00\u8D77\u8E22\u8FC7\u5173\u952E\u6BD4\u8D5B");
  }
  cleanPool(s2);
  let order = previous ? s2.history.at(-1).table.map((r) => r.club).reverse() : w.clubs.map((t) => t.id).sort((a, b) => s2.strength[a] - s2.strength[b] || b - a), queue = [];
  for (let i = 0; i < 18; i++) for (let c of order) holes[c][i] && queue.push({ c, n: holes[c][i], round: i + 1 });
  let gks = queue.slice(0, 50).filter((x) => keep(x.n)).length, size = Math.max(gks, Math.min(6, 50 - queue.slice(0, 50).length + gks)), entrants = Array.from({ length: 50 }, (_, i) => scout(s2, i < size ? 0 : 1 + i % 3, "draft").id);
  s2.draft = { active: !0, queue, order, entrants, pool: [...entrants], picks: [] }, stepDraft(s2);
}
function targets(s2) {
  let d = s2.draft, k = d.queue[0];
  return k ? d.pool.filter((id2) => group(s2.world.people[id2]) === 0 === keep(k.n)).sort((a, b) => rating(s2.world.people[b]) - rating(s2.world.people[a])) : [];
}
function register(s2, id2, extra = !1) {
  let d = s2.draft, { c, n, round } = d.queue.shift(), t = club(s2, c), p = s2.world.people[id2], old = s2.world.people[t.shirts[n - 1]], reason = retiring(s2, old) ? "\u9000\u5F79" : "\u5408\u7EA6\u7ED3\u675F";
  memory(s2, old.id, t.name + " \xB7 " + reason), release(s2, old, retiring(s2, old)), sign(s2, c, n, p, extra ? fairWage(s2, p) : 22, 3), p.draftYear = extra ? null : s2.season, d.pool = d.pool.filter((k) => k !== id2), d.picks.push({ id: id2, c, n, round, out: old.id, extra });
  let detail = (extra ? "\u81EA\u7531\u7B7E\u7EA6" : "\u7B2C " + round + " \u8F6E\u9009\u4E2D") + "\uFF0C\u63A5\u66FF" + old.name + "\uFF08" + reason + "\uFF09";
  memory(s2, id2, t.name + detail, old.id), eventLog(s2, c, extra ? "\u7B7E\u7EA6" : "\u9009\u79C0", id2, detail);
}
function stepDraft(s2) {
  let d = s2.draft, w = s2.world;
  for (; d.queue.length; ) {
    let k = d.queue[0], options = targets(s2);
    if (!options.length) {
      let id2 = w.free.find((id3) => group(w.people[id3]) === 0 === keep(k.n) && !retiring(s2, w.people[id3]) && !d.picks.some((p) => p.id === id3));
      register(s2, id2 || scout(s2, keep(k.n) ? 0 : 1 + k.n % 3).id, !0);
      continue;
    }
    if (k.c === s2.club) {
      note(s2, "draft-" + d.picks.length, "\u7B2C " + k.round + " \u8F6E \xB7 \u8F6E\u5230\u6211\u4EEC\u9009\u4EBA", "\u6309\u7F3A\u53E3\u8865\u5165 " + k.n + " \u53F7\u3002\u6BCF\u8F6E\u6BCF\u961F\u4E00\u4EBA\uFF0C\u9009\u79C0\u6743\u4E0D\u80FD\u4EA4\u6613\u3002", options.map((id2) => [id2, w.people[id2].name]), { story: "draft" });
      return;
    }
    let preferred = group(w.people[club(s2, k.c).shirts[k.n - 1]]);
    register(s2, options.slice(0, 7).find((id2) => group(w.people[id2]) === preferred) || options[0]);
  }
  for (let id2 of d.pool) w.free.push(id2);
  d.active = !1, d.pool = [], s2.season > 1 && rebuildOpponents(s2), s2.strength = w.clubs.map((t) => strength(s2, t.id)), note(s2, "draft-end", "\u9009\u79C0\u7ED3\u675F \xB7 \u7BA1\u7406\u5C42\u6765\u4FE1", "\u672C\u5C4A 50 \u4EBA\uFF0C\u672A\u88AB\u9009\u4E2D\u7684\u65B0\u4EBA\u5DF2\u8FDB\u5165\u81EA\u7531\u5E02\u573A\u3002\u8463\u4E8B\u4F1A\u8981\u6C42\u8054\u8D5B\u524D " + club(s2).target + " \u540D\u3002");
}
function choose(s2, id2) {
  return !s2.draft.active || s2.draft.queue[0]?.c !== s2.club || !targets(s2).includes(id2) ? !1 : (register(s2, id2), stepDraft(s2), !0);
}
function experience(s2, c, ids) {
  for (let id2 of ids) {
    let p = s2.world.people[id2], v = s2.stats[id2];
    if (!v) continue;
    v.goals && !p.firstGoal && (p.firstGoal = s2.season, memory(s2, id2, "\u751F\u6DAF\u9996\u7403 \xB7 " + club(s2, c).name));
    let mark4 = v.goals >= 7 ? "\u5355\u5B63\u6253\u5165\u4E03\u7403" : v.assists >= 5 ? "\u5355\u5B63\u4E94\u6B21\u52A9\u653B" : null;
    mark4 && p.mark !== s2.season && (p.mark = s2.season, breakthrough(s2, p, c, mark4));
  }
}
function closeRound(s2, w) {
  for (let f of w.games)
    if (f.result)
      for (let c of [f.home, f.away]) {
        if (!(f.home === c ? f.result.away : f.result.home))
          for (let [id2] of f.lineups[c]) {
            let p = s2.world.people[id2];
            group(p) > 1 || (p.cleanYear !== s2.season && (p.cleanYear = s2.season, p.clean = 0), ++p.clean === 4 && breakthrough(s2, p, c, "\u56DB\u6B21\u53C2\u4E0E\u96F6\u5C01"));
          }
        c === s2.club && f.lineups[c].some(([id2]) => s2.world.people[id2].breakYear === s2.season && rating(s2.world.people[id2]) >= 90) && remember(s2, "worldClass", "\u5728\u4EFB\u5185\u7A81\u7834\u81F3\u4F4D\u7F6E\u8BC4\u5206 90 \u5206");
      }
}
function rebuildOpponents(s2) {
  let w = s2.world;
  for (let c of s2.draft.order) {
    if (c === s2.club) continue;
    let t = club(s2, c), rng2 = random(s2, "recruit/" + c);
    if (rng2() > 0.62) continue;
    let incumbents = roster(s2, c).filter((p) => w.contracts[p.id].since < s2.season && stay(s2, p, c).close < 2).sort((a, b) => rating(a) - rating(b));
    for (let old of incumbents) {
      let p = w.free.map((id2) => w.people[id2]).filter((p2) => group(p2) === group(old) && !retiring(s2, p2) && rating(p2) > rating(old) + 5).sort((a, b) => rating(b) - rating(a))[0];
      if (!p) continue;
      let salary = fairWage(s2, p), cost = Math.max(0, salary - w.contracts[old.id].wageK) * 18;
      if (cost > t.budget - t.spent || rng2() > 0.76 - 0.013 * p.aim * (t.target - 4)) break;
      let n = t.shirts.indexOf(old.id) + 1;
      release(s2, old), sign(s2, c, n, p, salary), t.spent += cost, memory(s2, old.id, "\u4E0E" + t.name + "\u534F\u5546\u79BB\u961F"), memory(s2, p.id, "\u81EA\u7531\u52A0\u76DF" + t.name, old.id), eventLog(s2, c, "\u7B7E\u7EA6", p.id, "\u81EA\u7531\u52A0\u76DF\uFF0C\u63A5\u66FF" + old.name);
      break;
    }
  }
}

// src/game/competition/events.js
var library = [
  ["\u63A5\u73ED\u4EBA\u7684\u7403\u978B", "\u628A\u673A\u4F1A\u7559\u7ED9\u65B0\u4EBA", "\u8BF7\u8001\u5C06\u518D\u6491\u51E0\u573A", "\u4E24\u5957\u66F4\u8863\u67DC", "\u8BA9\u4E24\u4EBA\u4E00\u8D77\u7814\u7A76\u5BF9\u624B", "\u660E\u786E\u5404\u81EA\u7684\u4F4D\u7F6E"],
  ["\u66FF\u8865\u5E2D\u4E0A\u7684\u6700\u540E\u4E00\u4EF6\u80CC\u5FC3", "\u7B54\u5E94\u4E09\u8F6E\u5185\u7ED9\u673A\u4F1A", "\u660E\u786E\u6682\u65F6\u4E0D\u627F\u8BFA", "\u66F4\u8863\u5BA4\u91CC\u7684\u4E00\u53E5\u8FFD\u95EE", "\u5F53\u9762\u8BB2\u6E05\u5B89\u6392", "\u8BA9\u8868\u73B0\u51B3\u5B9A\u4E00\u5207"],
  ["\u8C01\u6765\u63A5\u53D7\u91C7\u8BBF", "\u8BA9\u4E3B\u89D2\u81EA\u5DF1\u8BF4", "\u8BF7\u961F\u53CB\u4E00\u540C\u51FA\u9762", "\u91C7\u8BBF\u4E4B\u540E", "\u516C\u5F00\u611F\u8C22\u642D\u6863", "\u8868\u626C\u4E2A\u4EBA\u62C5\u5F53"],
  ["\u6700\u540E\u4E00\u8D9F\u6298\u8FD4\u8DD1", "\u542C\u961F\u533B\u5EFA\u8BAE\u5B89\u6392\u8F6E\u4F11", "\u5C0A\u91CD\u672C\u4EBA\u7EE7\u7EED\u4E89\u53D6\u4E0A\u573A", "\u4F53\u80FD\u62A5\u544A\u9001\u5230\u4E86", "\u8BA9\u961F\u957F\u5E26\u4ED6\u6062\u590D", "\u4EA4\u7ED9\u6559\u7EC3\u7EC4\u5355\u72EC\u5904\u7406"],
  ["\u8001\u670B\u53CB\u7684\u7535\u8BDD", "\u8BF7\u4ED6\u4ECB\u7ECD\u8FD9\u540D\u7403\u5458", "\u6682\u65F6\u76F8\u4FE1\u73B0\u6709\u9635\u5BB9", "\u8FD8\u8BB0\u5F97\u90A3\u901A\u7535\u8BDD\u5417", "\u8BF7\u4ED6\u53C2\u4E0E\u65B0\u4EBA\u7684\u878D\u5165", "\u89E3\u91CA\u540D\u5355\u4E0A\u7684\u7ADE\u4E89"],
  ["\u961F\u957F\u8896\u6807\u4EA4\u7ED9\u8C01", "\u4EA4\u7ED9\u8001\u5C06", "\u4EA4\u7ED9\u5E74\u8F7B\u4E00\u4EE3", "\u6700\u540E\u4E00\u6B21\u8D5B\u524D\u52A8\u5458", "\u8BF7\u4E24\u4EBA\u4E00\u8D77\u53D1\u8A00", "\u8BA9\u5F53\u521D\u9009\u7684\u4EBA\u53D1\u8A00"],
  ["\u4E24\u4EE3\u4EBA\u7684\u5F55\u50CF\u8BFE", "\u548C\u4ED6\u5355\u72EC\u590D\u76D8", "\u8BF7\u961F\u53CB\u966A\u4ED6\u4E00\u8D77\u770B", "\u66F4\u8863\u5BA4\u91CC\u7684\u7B14\u8BB0", "\u628A\u5FC3\u5F97\u5206\u4EAB\u7ED9\u961F\u53CB", "\u7ED9\u4ED6\u7559\u4E0B\u79C1\u4EBA\u7A7A\u95F4"],
  ["\u9010\u6E10\u5B89\u9759\u7684\u66F4\u8863\u67DC", "\u7B54\u5E94\u4E09\u8F6E\u5185\u7ED9\u673A\u4F1A", "\u5766\u8A00\u76EE\u524D\u7684\u6392\u5E8F", "\u961F\u53CB\u66FF\u4ED6\u6572\u95E8", "\u5B89\u6392\u4E00\u6B21\u4E09\u65B9\u8C08\u8BDD", "\u575A\u6301\u6309\u72B6\u6001\u9009\u4EBA"],
  ["\u7403\u8FF7\u8BF7\u4F60\u7559\u53E5\u8BDD", "\u8BF7\u4ED6\u4EE3\u8868\u5168\u961F\u56DE\u590D", "\u4EA4\u7ED9\u642D\u6863\u4E00\u8D77\u56DE\u4FE1", "\u7B2C\u4E8C\u5C01\u6765\u4FE1", "\u5206\u4EAB\u4E24\u4EBA\u7684\u6545\u4E8B", "\u8BF7\u4E3B\u89D2\u72EC\u81EA\u9762\u5BF9"],
  ["\u4ED6\u4E0D\u613F\u505C\u4E0B\u6765", "\u63A5\u53D7\u4F11\u6574\u5EFA\u8BAE", "\u7ED9\u4ED6\u7ADE\u4E89\u673A\u4F1A", "\u8D5B\u524D\u6700\u540E\u4E00\u4EFD\u62A5\u544A", "\u7531\u642D\u6863\u966A\u540C\u6062\u590D", "\u4EA4\u7ED9\u6559\u7EC3\u7EC4\u7167\u770B"],
  ["\u4E24\u4E2A\u66FE\u7ECF\u7684\u642D\u6863", "\u542C\u542C\u4ED6\u63A8\u8350\u7684\u4EBA\u9009", "\u5148\u7ED9\u961F\u5185\u7403\u5458\u673A\u4F1A", "\u719F\u6089\u7684\u540D\u5B57", "\u8BF7\u4ED6\u5E26\u65B0\u961F\u53CB\u8BA4\u8BC6\u5927\u5BB6", "\u8BA9\u961F\u5185\u81EA\u7531\u7ADE\u4E89"],
  ["\u8D5B\u5B63\u5408\u7167\u7684\u4E2D\u5FC3", "\u8BF7\u8D44\u5386\u6700\u6DF1\u7684\u4EBA\u7AD9\u4E2D\u95F4", "\u8BA9\u65B0\u4E00\u4EE3\u7AD9\u4E2D\u95F4", "\u5199\u7ED9\u4E0B\u4E2A\u8D5B\u5B63", "\u4E24\u4EBA\u4E00\u8D77\u7F72\u540D", "\u7531\u5F53\u521D\u9009\u7684\u4EBA\u6267\u7B14"]
];

// src/game/competition/stories.js
var showBond = (x) => Math.max(-2, Math.min(2, Math.round((Number(x) - 50) / 20))) || 0, games = (s2, id2) => s2.stats[id2]?.games || 0;
var get = (s2, ids) => ids.map((id2) => s2.world.people[id2]);
function prompt(s2, q, back, body) {
  let row2 = library[q.index], i = back ? 3 : 0;
  note(s2, "story-" + q.k + "-" + i, row2[i], body, [["a", row2[i + 1]], ["b", row2[i + 2]]], { story: "people", arc: q.k, uid: q.ids[0], back });
}
function revisit(s2, q) {
  let [a, b] = get(s2, q.ids), t = club(s2), played = games(s2, a.id) - q.before, yes = q.first === "a", rng2 = random(s2, "ending/" + q.k), report = a.name + "\u5728\u8FD9\u6BB5\u65F6\u95F4\u51FA\u573A " + played + " \u6B21\u3002", line;
  if (q.left) {
    q.returnText = q.leftName + "\u5DF2\u7ECF\u79BB\u5F00\u4FF1\u4E50\u90E8\u3002\u8FD8\u8BB0\u5F97\u5F53\u65F6\u90A3\u6B21\u8C08\u8BDD\u5417\uFF1F\u7559\u4E0B\u7684\u4EBA\u60F3\u77E5\u9053\u4F60\u600E\u4E48\u60F3\u3002";
    let survivor = q.ids.find((id2) => id2 !== q.left);
    note(s2, "story-" + q.k + "-3", "\u7A7A\u51FA\u6765\u7684\u4F4D\u7F6E", q.returnText, [["a", "\u89E3\u91CA\u79BB\u961F\u539F\u56E0"], ["b", "\u8BA9\u7403\u5458\u76F4\u63A5\u7ADE\u4E89"]], { story: "people", arc: q.k, uid: survivor, back: !0 });
    return;
  }
  if (q.k === 0)
    line = played ? "\u8001\u961F\u5458" + b.name + "\u5728\u8D5B\u540E\u7559\u4E0B\u6765\uFF0C\u548C\u4ED6\u590D\u76D8\u4E86\u7B2C\u4E00\u811A\u89E6\u7403\u3002" : "\u4ED6\u8FD8\u6CA1\u6709\u7B49\u5230\u673A\u4F1A\u3002" + b.name + "\u628A\u6BD4\u8D5B\u7B14\u8BB0\u9012\u7ED9\u4E86\u4ED6\u3002", played && yes && (link(s2, a.id, b.id, 16, "\u7B2C\u4E00\u6B21\u4E00\u8D77\u590D\u76D8"), breakthrough(s2, a, s2.club, "\u5F97\u5230\u8001\u961F\u5458\u70B9\u62E8\u5E76\u5728\u6B63\u5F0F\u6BD4\u8D5B\u4E2D\u5B9E\u8DF5"));
  else if (q.k === 1) {
    if (line = yes ? played ? "\u4F60\u5151\u73B0\u4E86\u51FA\u573A\u627F\u8BFA\u3002" : "\u4F60\u6CA1\u6709\u5151\u73B0\u51FA\u573A\u627F\u8BFA\u3002" : "\u4F60\u5F53\u65F6\u6CA1\u6709\u627F\u8BFA\u51FA\u573A\u3002", yes && (link(s2, t.boss, a.id, played ? 10 : -17, line), !played))
      for (let f of friends(s2, a.id)) rng2() < 0.68 && link(s2, t.boss, f.id, -5, "\u66FF" + a.name + "\u7684\u843D\u7A7A\u627F\u8BFA\u611F\u5230\u5931\u671B");
    q.broken = yes && !played;
  } else if (q.k === 2)
    line = yes ? b.name + "\u8BF4\u4ED6\u6CA1\u6709\u542C\u5230\u81EA\u5DF1\u7684\u540D\u5B57\u3002" : "\u7403\u8FF7\u8BB0\u4F4F\u4E86\u8FD9\u5BF9\u642D\u6863\u3002";
  else if (q.k === 3) {
    let rest = played < 2, advice = t.staff[3], fit = t.staff[4], ok = rest || rng2() < 0.23 + 0.04 * (advice.level + fit.level);
    line = (rest ? "\u4ED6\u5F97\u5230\u4E86\u4F11\u606F\u3002" : "\u4ED6\u7EE7\u7EED\u53C2\u52A0\u6BD4\u8D5B\u3002") + "\u961F\u533B" + advice.name + "\u548C\u4F53\u80FD\u6559\u7EC3" + fit.name + (ok ? "\u786E\u8BA4\u4ED6\u6062\u590D\u5F97\u4E0D\u9519\u3002" : "\u63D0\u9192\u4F60\uFF0C\u4ED6\u4ECD\u5F88\u75B2\u60EB\u3002"), s2.energy?.[a.id] && (s2.energy[a.id].value = Math.max(0, Math.min(100, s2.energy[a.id].value + (ok ? 6 : -5)))), memory(s2, a.id, line);
  } else if (q.k === 4) {
    let joined = t.shirts.includes(q.other);
    line = joined ? "\u90A3\u4F4D\u8001\u670B\u53CB\u771F\u7684\u6765\u4E86\u3002" + b.name + "\u60F3\u77E5\u9053\u4F60\u5BF9\u81EA\u5DF1\u7684\u5B89\u6392\u3002" : "\u7A97\u53E3\u5DF2\u7ECF\u5173\u95ED\uFF0C\u4ED6\u63A8\u8350\u7684\u4EBA\u6CA1\u6709\u6765\u3002" + b.name + "\u677E\u4E86\u53E3\u6C14\u3002", joined && link(s2, a.id, q.other, 20, "\u91CD\u9022\u5728\u540C\u4E00\u5BB6\u4FF1\u4E50\u90E8");
  } else line = (yes ? a : b).name + "\u95EE\uFF0C\u8C01\u6765\u66FF\u5168\u961F\u7559\u4E0B\u51E0\u53E5\u8BDD\uFF1F";
  q.returnText = report + line, prompt(s2, q, !0, q.returnText);
}
function storyRound(s2, w) {
  if (w.kind !== "league") return;
  let r = w.round;
  for (let q of s2.arcs) !q.done && q.due === r && revisit(s2, q);
}
function resolveStory(s2, m, key3) {
  let q = s2.arcs.find((x) => x.k === m.arc);
  if (!q || q.done) return !1;
  let [a, b] = get(s2, q.ids), yes = key3 === "a", coach = club(s2).boss, label2 = m.choices.find((x) => x[0] === key3)[1];
  if (m.back && q.left) {
    let survivor = q.ids.find((id2) => id2 !== q.left);
    link(s2, coach, survivor, yes ? 4 : -2, label2), q.done = !0, q.last = key3;
  } else if (m.back)
    link(s2, a.id, b.id, yes ? 10 : q.k === 2 ? -4 : 2, label2), link(s2, coach, yes ? b.id : a.id, yes ? 4 : 6, label2), q.broken && yes && bond(s2, coach, a.id) < 50 && link(s2, coach, a.id, 5, "\u4E09\u65B9\u8C08\u8BDD\u4FEE\u590D\u627F\u8BFA\u88C2\u75D5"), q.broken && yes && bond(s2, coach, a.id) >= 50 && remember(s2, "dressingRoom", "\u5316\u89E3" + a.name + "\u7684\u51FA\u573A\u77DB\u76FE"), q.done = !0, q.last = key3;
  else {
    q.first = key3;
    let favor = [yes, !0, yes, !yes, yes, yes][q.k];
    link(s2, coach, a.id, q.k === 1 ? yes ? 2 : -3 : favor ? 6 : -2, label2), q.k !== 1 && link(s2, coach, b.id, favor ? -2 : 5, label2), q.k === 4 && q.other && s2.world.people[q.other] && link(s2, a.id, q.other, 16, "\u4E00\u8D77\u8E22\u8FC7\u7403\u7684\u8001\u670B\u53CB");
  }
  return m.resolution = "\u4E0E\u4F60\u7684\u5173\u7CFB\u3000" + a.name + " " + showBond(bond(s2, coach, a.id)) + "\u3000" + b.name + " " + showBond(bond(s2, coach, b.id)) + "\u3002\u4E24\u4EBA\u4E4B\u95F4 " + showBond(bond(s2, a.id, b.id)) + "\u3002", eventLog(s2, s2.club, "\u66F4\u8863\u5BA4", a.id, m.title + " \xB7 " + label2), !0;
}

// src/game/competition/calendar.js
var matchDay = (w) => w.kind === "league" ? (w.round - 1) * 7 : ([2, 6, 12, 18][w.round] - 1) * 7 + 3;
function dateLabel(s2, day = s2.day) {
  let d = new Date(Date.UTC(2025 + s2.season, 7, 8 + day));
  return d.toISOString().slice(0, 10).replaceAll("-", ".") + " \u5468" + "\u65E5\u4E00\u4E8C\u4E09\u56DB\u4E94\u516D"[d.getUTCDay()];
}
var wages = (s2, t) => t.shirts.reduce((n, p) => n + s2.world.contracts[p].wageK, 0), firstOpen = (s2) => s2.weeks.find((w) => w.games.some((f) => f.away !== null && !f.result)), mine = (s2, w) => w?.games.find((f) => f.away !== null && !f.result && [f.home, f.away].includes(s2.club)), waiting = (s2) => s2.inbox.find((m) => m.choices && !m.answer);
function message(s2, id2, title, body, choices = null) {
  s2.inbox.some((m) => m.id === id2) || s2.inbox.unshift({ day: s2.day, id: id2, title, body, choices, read: !1 });
}
function pay2(t, day, reason, amount) {
  t.balance += amount, t.ledger.push({ day, reason, amount });
}
function target(s2, c, choice) {
  let team2 = s2.world.clubs[c], rank = powerRank(s2, c);
  team2.target = Math.max(1, Math.min(8, rank + 1) - (choice === "push" ? 2 : 0)), team2.operations = choice;
}
function openYear(s2, migrated = !1) {
  s2.day = -7, s2.inbox = [], s2.prepared = null, s2.startBalance = [];
  for (let team2 of s2.world.clubs)
    s2.startBalance.push(team2.balance), team2.ledger = [], team2.moves = 0, team2.sponsor = null;
  migrated && (s2.day = firstOpen(s2) ? matchDay(firstOpen(s2)) : 122, message(s2, "migration", "\u65E7\u751F\u6DAF\u5DF2\u63A5\u5165", "\u6CBF\u7528\u5DF2\u6709\u8D5B\u679C\u3001\u6218\u672F\u3001\u4F53\u80FD\u3001\u505C\u8D5B\u4E0E\u5C65\u5386\u3002\u4E2A\u4EBA\u7EDF\u8BA1\u548C\u6536\u652F\u4ECE\u63A5\u5165\u4E4B\u65E5\u5F00\u59CB\u3002"), refreshGoals(s2, !0));
}
function refreshGoals(s2, migrated = !1) {
  for (let team3 of s2.world.clubs) {
    let rank = powerRank(s2, team3.id);
    target(s2, team3.id, rank >= 3 && rank <= 6 && team3.balance > 2e4 ? "push" : "safe"), team3.id === s2.club && target(s2, team3.id, "safe");
  }
  let team2 = s2.world.clubs[s2.club];
  migrated || message(s2, "board", "\u8463\u4E8B\u4F1A\u8D5B\u5B63\u76EE\u6807", "\u8054\u8D5B\u524D " + team2.target + " \u540D\u3002\u8FBE\u6807\u540E\u4FF1\u4E50\u90E8\u83B7\u5F97\u5956\u91D1\uFF0C\u4E0B\u5B63\u9884\u7B97\u4F1A\u53C2\u8003\u672C\u5B63\u7ED3\u4F59\u3002");
}
function answer(s2, id2, key3) {
  let item = waiting(s2), t = s2.world.clubs[s2.club];
  return item?.id !== id2 || !item.choices.some(([value]) => value === key3) || (item.story === "draft" ? !choose(s2, key3) : !resolveStory(s2, item, key3)) ? !1 : (item.story === "draft" && (s2.draftMemory ??= []).push([key3, ...item.choices.map((v) => v[0]).filter((id3) => id3 !== key3)]), item.answer = item.choices.find((c) => c[0] === key3)[1], item.read = !0, !0);
}
function availableEnergy(s2, w, club2, num) {
  let uid = s2.world.clubs[club2].shirts[num - 1], last = s2.energy?.[uid] ?? s2.energy?.[club2 + "/" + num];
  return last ? Math.min(100, last.value + 7.5 * Math.max(0, (w ? matchDay(w) : s2.day) - last.day)) : 100;
}
function ban(s2, kind, club2, n) {
  let uid = s2.world.clubs[club2].shirts[n - 1];
  return s2.life?.people?.[uid]?.out && s2.weeks.some((w) => w.kind === kind && w.games.some((g) => g.id === s2.life.people[uid].out && !g.result)) ? 1 : (s2.discipline[kind + "/" + uid] ?? s2.discipline[[kind, club2, n].join("/")])?.ban || 0;
}
function prepare(s2, w) {
  for (let f of w.games)
    if (!(f.result || f.away === null))
      for (let c of [f.home, f.away]) {
        let cover = function(n, g) {
          let old = t.shirts[n - 1], id2 = s2.world.free.find((id3) => group(s2.world.people[id3]) === g && !s2.discipline[w.kind + "/" + id3]?.ban), p = id2 ? s2.world.people[id2] : scout(s2, g);
          (s2.cover ??= []).push({ c, n, old, contract: s2.world.contracts[p.id], id: p.id }), sign(s2, c, n, p, 0, 1), c === s2.club && message(s2, "cover-" + f.id + "-" + n, "\u505C\u8D5B\u5E94\u6025\u501F\u8C03", p.name + " \u4EC5\u66FF\u8865\u672C\u573A\u7F3A\u53E3\uFF0C\u8D5B\u540E\u81EA\u52A8\u5F52\u8FD8\u3002");
        }, t = s2.world.clubs[c], banned = (n) => ban(s2, w.kind, c, n), replace = (a, b) => {
          exchange(s2, c, a, c, b), t.moves++, c === s2.club && message(s2, "fill-" + f.id + "-" + a, "\u8865\u8DB3\u53EF\u7528\u9635\u5BB9", member(s2, c, a).name + " \u4E34\u65F6\u8865\u5165\u6BD4\u8D5B\u540D\u5355\uFF0C\u63A5\u66FF " + a + " \u53F7\u3002\u53EF\u5728\u7403\u961F\u9875\u8C03\u6574\u3002");
        };
        banned(1) && banned(16) && cover(16, 0);
        let out = Array.from({ length: 14 }, (_, i) => i + 2), bench = [17, 18].filter((n) => !banned(n)), count = 0;
        for (let n of out.filter(banned)) {
          if (!bench.length || c === s2.club && out.filter((k) => !banned(k)).length >= 10) break;
          replace(n, bench.shift()), count++;
        }
        for (; out.filter((n) => !banned(n)).length < 10; ) cover(out.find(banned), 2);
        if (c === s2.club || !bench.length || count) continue;
        let energy = (n) => availableEnergy(s2, w, c, n), tired = out.filter((n) => !banned(n) && energy(n) < (t.operations === "push" ? 45 : 55)).sort((a, b) => energy(a) - energy(b))[0];
        if (!tired) continue;
        let score2 = (n) => member(s2, c, n).attributes.reduce((a, b) => a + b, 0) + energy(n) * 0.4, fresh = bench.filter((n) => energy(n) > 85).sort((a, b) => score2(b) - score2(a))[0];
        fresh && score2(fresh) > score2(tired) && replace(tired, fresh);
      }
  s2.prepared = w.kind + "-" + w.round;
}
function advanceDate(s2, rows3) {
  let w = firstOpen(s2);
  return !w || waiting(s2) || s2.draft.active || blocked(s2) || !s2.trialLife && !advanceLife(s2, w) ? !1 : (s2.day = matchDay(w), s2.prepared !== w.kind + "-" + w.round && prepare(s2, w), !0);
}
function afterGame(s2, w, f, table3, next2) {
  s2.day = matchDay(w);
  let self = s2.club, r = f.result;
  for (let c of [f.home, f.away]) {
    let t = s2.world.clubs[c], win = c === f.home ? r.home > r.away : r.away > r.home;
    c === f.home && pay2(t, s2.day, "\u4E3B\u573A\u95E8\u7968", 970), w.kind === "league" ? (pay2(t, s2.day, "\u8054\u8D5B\u5206\u6210", 1360), pay2(t, s2.day, "\u7403\u5458\u5468\u85AA", -wages(s2, t)), t.sponsor === "wins" && win && pay2(t, s2.day, "\u80DC\u573A\u8D5E\u52A9", 350)) : (win || r.penaltyWinner === c) && pay2(t, s2.day, "\u676F\u8D5B\u5956\u91D1", 300 * (w.round + 1));
  }
  if ([f.home, f.away].includes(self)) {
    let teams = s2.world.clubs, details = teams[f.home].name + " " + r.home + "\u2013" + r.away + " " + teams[f.away].name + (r.penalties ? "\uFF08\u70B9\u7403 " + r.penalties.join("\u2013") + "\uFF09" : ""), bans = Object.keys(r.cards?.[self] || {}).filter((n) => ban(s2, w.kind, self, n)).map((n) => member(s2, self, n).name);
    message(s2, f.id, w.kind === "league" ? "\u8054\u8D5B\u7B2C " + w.round + " \u8F6E" : "\u676F\u8D5B\u6218\u62A5", details + (bans.length ? "\u3002\u4E0B\u573A\u540C\u9879\u8D5B\u4E8B\u505C\u8D5B\u3000" + bans.join("\u3001") : ""));
  }
  if (w.games.every((g) => g.away === null || g.result)) {
    if (w.kind === "league" && w.round === 18) {
      let rows3 = table3(s2);
      rows3.forEach((row2, i) => {
        let t = s2.world.clubs[row2.club];
        if (pay2(t, s2.day, "\u8054\u8D5B\u6392\u540D\u5956\u91D1", (10 - i) * 250), i < t.target && pay2(t, s2.day, "\u8FBE\u6210\u8D5B\u5B63\u76EE\u6807", t.operations === "push" ? 5e3 : 2e3), t.debt > 0 && t.balance > 3e3) {
          let due = Math.min(t.balance - 3e3, t.debt);
          t.debt -= due, pay2(t, s2.day, "\u5F52\u8FD8\u8463\u4E8B\u4F1A\u57AB\u6B3E", -due);
        }
        t.balance > 32e3 && pay2(t, s2.day, "\u8463\u4E8B\u4F1A\u63D0\u53D6\u8D85\u989D\u7ED3\u4F59\u7684 60%", -Math.floor((t.balance - 32e3) * 0.6));
      });
      let place = rows3.findIndex((t) => t.club === self) + 1;
      message(s2, "summary", "\u8463\u4E8B\u4F1A\u8D5B\u5B63\u8BC4\u4F30", "\u8054\u8D5B\u7B2C " + place + " \u540D\uFF0C" + (place <= s2.world.clubs[self].target ? "\u5DF2\u8FBE\u6210\u76EE\u6807\uFF0C\u5956\u91D1\u5DF2\u5165\u8D26\u3002" : "\u672A\u5B8C\u6210\u672C\u8D5B\u5B63\u76EE\u6807\u3002") + " \u5E74\u5EA6\u6700\u4F73\u6559\u7EC3\u6765\u81EA" + s2.world.clubs[s2.best].name + "\u3002");
    }
    next2 || message(s2, "end", "\u672C\u8D5B\u5B63\u7ED3\u675F", "\u6210\u7EE9\u548C\u6536\u652F\u5DF2\u7ED3\u7B97\u3002\u8FDB\u5165\u65B0\u8D5B\u5B63\u540E\uFF0C\u4ECD\u5C06\u6267\u6559\u5F53\u524D\u7403\u961F\u3002");
  }
}
function restoreCover(s2, w) {
  for (let { c, n, old, id: id2, contract } of s2.cover || []) {
    let t = s2.world.clubs[c];
    t.shirts[n - 1] = old;
    let d = s2.discipline[w.kind + "/" + old];
    d?.ban && d.ban--, s2.world.contracts[id2] = contract, s2.world.free.push(id2);
  }
  s2.cover = [];
}

// src/game/competition/life.js
var { zones: zones2, vocab: vocab2, rows: rows2 } = assets, rng = (...a) => seeded(hash(a.join("|"))), take = (a, R) => a[Math.floor(R() * a.length)], p5 = (x) => clamp(Math.round((x - 50) / 20), -2, 2) || 0, rel = (s2, a, b) => p5(bond(s2, a, b));
function createLife() {
  return { people: {}, history: [], open: [], seen: {}, last: {}, pair: {}, calls: [], used: {}, stats: {}, serial: 0 };
}
function profile2(L, s2, id2) {
  if (L.people[id2]) return L.people[id2];
  let p = s2.world.people[id2], R = rng("persona", id2, s2.world.seed), f = () => Math.floor(R() * 5) - 2, attitude = p.preferences?.xObey;
  return L.people[id2] = { name: p.name, firm: f(), direct: f(), care: f(), aim: p.aim != null ? p.aim - 2 : f(), duty: Number.isFinite(attitude) ? clamp(Math.round(attitude), -2, 2) : f(), hobby: take(vocab2.hobby, R), scars: {}, gear: [], weddings: 0, rest: 0, meet: [], lastAction: -99 };
}
function prepareLife(L, s2) {
  for (let t of s2.world.clubs)
    if (!(L.focus != null && L.focus !== t.id)) {
      for (let [id2, role, name] of [["board", "\u8463\u4E8B\u957F", ["\u9AD8\u6587\u7965", "\u5434\u4E91\u6749", "\u91D1\u656C\u4E4B", "\u7AE5\u5353\u5BD2", "\u859B\u9773", "\u827E\u5357", "\u5B89\u6B63\u5CA9", "\u6797\u51E1\u6C5F", "\u4E01\u53EF\u4E00", "\u6E29\u5C11\u4E91"][t.id]], ["fans", "\u7403\u8FF7\u4F1A\u4EE3\u8868", ["\u5B8B\u84C9", "\u738B\u5C0F\u6EE1", "\u5F20\u5411\u9633", "\u6C5F\u60A6", "\u4E01\u53CC", "\u5B5F\u826F", "\u9648\u6B4C", "\u9646\u9F50", "\u65B9\u7F07", "\u9AD8\u6210"][t.id]]]) {
        let key3 = id2 + t.id;
        s2.world.people[key3] ??= { id: key3, job: role, name };
      }
      for (let id2 of [...t.shirts, t.boss, ...t.staff.map((x) => x.id), "board" + t.id, "fans" + t.id]) profile2(L, s2, id2);
    }
}
function change(L, s2, e, a, b, by) {
  let was = rel(s2, a, b), now = clamp(was + by, -2, 2);
  now !== was && (link(s2, a, b, now * 20 + 50 - bond(s2, a, b), e.title), e.effects.push({ a, b, was, now }));
}
var responses = {
  \u7269\u54C1: ["\u5F53\u9762\u628A\u4E8B\u60C5\u8BF4\u6E05\u695A\uFF0C\u8BF7\u5F53\u4E8B\u4EBA\u8865\u6551", "\u5148\u542C\u53CC\u65B9\u5355\u72EC\u89E3\u91CA\uFF0C\u4EA4\u7ED9\u52A9\u6559\u534F\u8C03", "\u8BA9\u4E24\u4E2A\u4EBA\u81EA\u5DF1\u5904\u7406"],
  \u805A\u9910: ["\u4E24\u4EBA\u90FD\u53BB\uFF0C\u7EA6\u597D\u56DE\u7A0B\u65F6\u95F4", "\u8BF7\u7403\u8FF7\u4F1A\u628A\u6D3B\u52A8\u6539\u6210\u5348\u9910", "\u6211\u53BB\u89C1\u7403\u8FF7\uFF0C\u4E24\u540D\u7403\u5458\u7559\u961F"],
  \u516C\u76CA: ["\u8BA9\u4E24\u4EBA\u81EA\u5DF1\u5B89\u6392\u5206\u5DE5", "\u628A\u4E3B\u8BB2\u673A\u4F1A\u4EA4\u7ED9\u540E\u8005", "\u6539\u8BF7\u52A9\u6559\u5E26\u961F\u53C2\u52A0"],
  \u5174\u8DA3: ["\u8BA9\u4E24\u4EBA\u4E00\u8D77\u4E3B\u6301", "\u7531\u53D1\u8D77\u4EBA\u6765\u4E3B\u6301", "\u8BF7\u4E24\u4E2A\u4EBA\u8F6E\u6D41\u5E26\u4E00\u573A"],
  \u91C7\u8BBF: ["\u4E00\u8D77\u51FA\u9762\u89E3\u91CA", "\u8BA9\u5F53\u4E8B\u4EBA\u81EA\u5DF1\u6F84\u6E05", "\u8BF7\u52A9\u6559\u51FA\u9762\u4FDD\u62A4\u961F\u5458"],
  \u5BB6\u4E8B: ["\u6279\u51C6\u8BF7\u5047\uFF0C\u5B89\u6392\u961F\u53CB\u9876\u73ED", "\u5148\u8BF7\u961F\u53CB\u534F\u8C03\u65F6\u95F4", "\u4E0D\u540C\u610F\u7F3A\u5E2D\uFF0C\u8BF7\u672C\u4EBA\u51B3\u5B9A"],
  \u5A5A\u793C: ["\u51C6\u5047\uFF0C\u4E0D\u7528\u8D76\u56DE\u6765", "\u5B89\u6392\u8F66\u63A5\u9001\uFF0C\u4E89\u53D6\u4E24\u5934\u517C\u987E", "\u5E0C\u671B\u4ED6\u8C03\u6574\u5A5A\u671F\uFF0C\u4E0D\u5F3A\u8FEB"],
  \u8EAB\u4F53: ["\u91C7\u7EB3\u961F\u533B\u5EFA\u8BAE\uFF0C\u51CF\u91CF\u8BAD\u7EC3", "\u5148\u590D\u67E5\u518D\u51B3\u5B9A", "\u6309\u7167\u5E73\u65F6\u7684\u5B89\u6392\u8BAD\u7EC3"],
  \u673A\u4F1A: ["\u627F\u8BFA\u4E0B\u4E00\u6B21\u6709\u8D44\u683C\u53C2\u8D5B\u65F6\u8BA9\u4ED6\u51FA\u573A", "\u627F\u8BFA\u63A5\u4E0B\u6765\u4E24\u6B21\u6709\u8D44\u683C\u53C2\u8D5B\u65F6\u81F3\u5C11\u51FA\u573A\u4E00\u6B21", "\u5766\u767D\u8BF4\u76EE\u524D\u65E0\u6CD5\u4FDD\u8BC1\u4E0A\u573A"],
  \u7EED\u7EA6: ["\u4ECA\u5929\u5C31\u5411\u8463\u4E8B\u957F\u4E3E\u8350", "\u8BF7\u8463\u4E8B\u957F\u548C\u672C\u4EBA\u9762\u8C08", "\u4E0D\u4E88\u4E3E\u8350\uFF0C\u4FDD\u7559\u6B63\u5E38\u7EED\u7EA6\u7A0B\u5E8F"],
  \u544A\u522B: ["\u8BA9\u4E24\u4E2A\u961F\u53CB\u4E00\u8D77\u6253\u4E2A\u7535\u8BDD", "\u9080\u8BF7\u4ED6\u804A\u804A\u63A5\u4E0B\u6765\u7684\u5206\u5DE5", "\u8BA9\u4ED6\u81EA\u5DF1\u6D88\u5316"],
  \u95EA\u5149: ["\u8BA9\u7403\u5458\u81EA\u5DF1\u9009\u4E00\u4EF6\u4E1C\u897F\u7559\u4F5C\u7EAA\u5FF5", "\u8BF7\u642D\u6863\u4E00\u8D77\u63A5\u53D7\u91C7\u8BBF", "\u7ED9\u5E55\u540E\u961F\u53CB\u4E00\u6B21\u516C\u5F00\u81F4\u8C22"],
  \u4F4E\u8C37: ["\u7ED9\u4ED6\u5355\u72EC\u770B\u5F55\u50CF", "\u8BF7\u961F\u53CB\u966A\u4ED6\u52A0\u7EC3", "\u7ED9\u4ED6\u4E00\u5929\u65F6\u95F4\u72EC\u5904"],
  \u7834\u51B0: ["\u540C\u610F\u961F\u957F\u7EC4\u7EC7\u548C\u89E3", "\u6211\u5355\u72EC\u5411\u4E24\u4EBA\u89E3\u91CA", "\u6682\u65F6\u5206\u5F00\u5B89\u6392"],
  \u8F6C\u4F1A: ["\u628A\u8BF7\u6C42\u9012\u4EA4\u8463\u4E8B\u957F", "\u8BF7\u4ED6\u7ED9\u7403\u961F\u4E00\u6B21\u633D\u7559\u673A\u4F1A", "\u660E\u786E\u5E0C\u671B\u4ED6\u7559\u4E0B"],
  \u56DE\u793C: ["\u8BA9\u4E24\u4EBA\u4E00\u540C\u8D74\u7EA6", "\u8BA9\u53D7\u9080\u8005\u81EA\u5DF1\u51B3\u5B9A", "\u9080\u8BF7\u5BF9\u65B9\u6765\u57FA\u5730\u89C1\u9762"],
  \u5151\u73B0: ["\u8BF4\u660E\u4E0A\u6B21\u6CA1\u529E\u6210\u7684\u539F\u56E0", "\u8BF7\u961F\u957F\u966A\u540C\u8C08\u8BDD", "\u627F\u8BA4\u81EA\u5DF1\u5931\u7EA6\u5E76\u9053\u6B49"],
  \u4EA4\u68D2: ["\u5B89\u6392\u4E24\u4E2A\u4EBA\u5408\u4F5C", "\u8BF7\u672C\u4EBA\u81EA\u5DF1\u9009\u62E9\u642D\u6863", "\u5148\u8BA9\u52A9\u6559\u8003\u5BDF"]
}, quotes = {
  \u673A\u4F1A: ["\u6211\u6CA1\u8981\u60A8\u4FDD\u6211\u9996\u53D1\uFF0C\u66FF\u8865\u4E0A\u53BB\u4E5F\u884C\u3002", "\u81F3\u5C11\u544A\u8BC9\u6211\u4EC0\u4E48\u65F6\u5019\u80FD\u518D\u8E22\u4E00\u573A\u3002", "\u6211\u8981\u505A\u70B9\u4EC0\u4E48\uFF0C\u624D\u80FD\u4ECE\u770B\u53F0\u56DE\u5230\u573A\u4E0A\uFF1F", "\u60A8\u80FD\u7559\u4E00\u573A\u7ED9\u6211\u5417\uFF1F"],
  \u544A\u522B: ["\u8FDE\u8F66\u4E0A\u5750\u54EA\u513F\u6211\u90FD\u5F97\u91CD\u65B0\u60F3\u4E86\u3002", "\u6211\u8FD8\u7559\u7740\u4ED6\u5728\u961F\u91CC\u7528\u7684\u676F\u5B50\u3002", "\u6211\u4EE5\u4E3A\u8D70\u7684\u4F1A\u662F\u6211\u3002", "\u60F3\u542C\u4ED6\u4EB2\u53E3\u8DDF\u6211\u9053\u58F0\u522B\u3002"],
  \u95EA\u5149: ["\u6211\u60F3\u8BA9\u5BB6\u91CC\u4EBA\u4E5F\u9AD8\u5174\u4E00\u6B21\u3002", "\u90A3\u665A\u966A\u6211\u52A0\u7EC3\u7684\u4EBA\uFF0C\u5F97\u628A\u4ED6\u4E5F\u53EB\u6765\u3002", "\u91C7\u8BBF\u80FD\u4E0D\u80FD\u5E26\u4E0A\u961F\u53CB\uFF1F", "\u6211\u4E0D\u60F3\u4E00\u4E2A\u4EBA\u7AD9\u5728\u955C\u5934\u524D\u3002"],
  \u4F4E\u8C37: ["\u6211\u6709\u70B9\u6015\u518D\u62FF\u5230\u90A3\u79CD\u673A\u4F1A\u3002", "\u662F\u4E0D\u662F\u8BE5\u6362\u4E2A\u529E\u6CD5\u7EC3\u4E86\uFF1F", "\u6211\u77E5\u9053\u5927\u5BB6\u90FD\u76EF\u7740\u6211\u3002", "\u518D\u4E0D\u8FDB\u7403\u6211\u90FD\u5FEB\u5FD8\u4E86\u600E\u4E48\u5E86\u795D\u4E86\u3002"],
  \u7EED\u7EA6: ["\u6211\u8BE5\u628A\u623F\u5B50\u591A\u79DF\u4E00\u5E74\u5417\uFF1F", "\u5BB6\u91CC\u95EE\u6211\u660E\u5E74\u642C\u4E0D\u642C\uFF0C\u6211\u7B54\u4E0D\u4E0A\u6765\u3002", "\u6211\u60F3\u5148\u542C\u542C\u60A8\u5BF9\u6211\u7684\u5B89\u6392\u3002", "\u6211\u4E0D\u60F3\u4ECE\u522B\u4EBA\u5634\u91CC\u77E5\u9053\u81EA\u5DF1\u8981\u8D70\u3002"],
  \u8EAB\u4F53: ["\u6211\u4E0D\u60F3\u628A\u4F4D\u7F6E\u8BA9\u51FA\u53BB\u3002", "\u8BA9\u6211\u81EA\u5DF1\u8BD5\u4E00\u8BD5\u5427\u3002", "\u6211\u4E0D\u60F3\u56E0\u4E3A\u7D2F\u88AB\u6362\u6389\u3002", "\u4ECA\u5929\u6211\u5230\u5E95\u8BE5\u8DDF\u54EA\u7EC4\u7EC3\uFF1F"],
  \u8F6C\u4F1A: ["\u6211\u60F3\u6362\u4E2A\u5730\u65B9\u8E22\u7403\u3002", "\u5E2E\u6211\u628A\u8F6C\u4F1A\u7533\u8BF7\u9012\u4E0A\u53BB\u5427\u3002", "\u79BB\u5F00\u5BF9\u5927\u5BB6\u90FD\u597D\u3002", "\u80FD\u4E0D\u80FD\u8BA9\u6211\u53BB\u522B\u5904\u8BD5\u8BD5\uFF1F"]
}, pool = (L, c, kind, options, R) => {
  let key3 = c + "/" + kind, a = L.used[key3] ??= [];
  a.length >= options.length && (a = L.used[key3] = []);
  let idx = take(options.map((_, i) => i).filter((i) => !a.includes(i)), R);
  return a.push(idx), options[idx];
};
function scene(L, s2, c, k, a, b, d, h, R, prev) {
  let t = s2.world.clubs[c], P = (id2) => profile2(L, s2, id2), A = P(a), B = P(b), p = s2.world.people[a], x = A.name, y = B.name, bag = (key3, list3) => pool(L, c, key3, list3, R), one = (key3) => bag(key3, vocab2[key3]), at = (z2) => bag(z2, zones2[z2]), say2 = (who2, line2) => who2 + "\uFF1A\u201C" + line2 + "\u201D", cast = { \u52A9\u6559: t.staff[0].id, \u961F\u533B: t.staff[3].id, \u8463\u4E8B\u957F: "board" + c, \u7403\u8FF7\u4F1A\u4EE3\u8868: "fans" + c, \u57F9\u517B\u5E08: t.staff[2].id }, role = { \u805A\u9910: "\u7403\u8FF7\u4F1A\u4EE3\u8868", \u516C\u76CA: "\u7403\u8FF7\u4F1A\u4EE3\u8868", \u56DE\u793C: "\u7403\u8FF7\u4F1A\u4EE3\u8868", \u7EED\u7EA6: "\u8463\u4E8B\u957F", \u8F6C\u4F1A: "\u8463\u4E8B\u957F", \u8EAB\u4F53: "\u961F\u533B", \u4F4E\u8C37: "\u57F9\u517B\u5E08", \u4EA4\u68D2: "\u57F9\u517B\u5E08" }[k] || "\u52A9\u6559", u = cast[role], z = role + P(u).name, e = { id: ++L.serial, year: s2.season, day: d, c, k, a, b, u, coach: t.boss, role, title: k, effects: [], choices: [...responses[k]], prev: prev?.id, lines: [], actors: [a, b, u, t.boss] }, line = (...l) => e.lines.push(...l), comment = () => bag("q" + k, quotes[k]), aged = years(s2, p) >= 30, last = h.last.slice(-5), games3 = last.filter((g) => g.g).length;
  switch (k) {
    case "\u7269\u54C1": {
      let old = A.gear.find((g) => !g.used), row2 = old && R() < 0.65 ? rows2[3] : bag("incident", rows2), prior = row2 === rows2[3] ? old : null;
      prior && (prior.used = !0, e.prev = prior.id), e.item = prior?.item || bag(row2.key, row2.items), e.row = row2.key;
      let value = prior ? "\u7B2C" + prior.year + "\u5B63\u7279\u610F\u7559\u4E0B\u7684" : "";
      e.place = at(row2.z), e.title = e.item + "\u98CE\u6CE2", line(e.place + "\uFF0C" + x + "\u7684" + value + e.item + row2.incident + "\u3002", say2(x, row2.why + "\u3002"), say2(y, row2.excuse + "\u3002")), prior && line("\u90A3\u6B21\u6BD4\u8D5B\u540E\uFF0C\u662F\u6559\u7EC3\u8BA9\u4ED6\u6311\u4E00\u4EF6\u4E1C\u897F\u7559\u5FF5\u7684\u3002"), rel(s2, a, b) < 0 && A.firm > 0 && (line(z + "\u8D76\u5230\u65F6\uFF0C\u4E24\u4EBA\u5DF2\u7ECF\u52A8\u4E86\u624B\u3002"), e.fight = !0);
      break;
    }
    case "\u805A\u9910": {
      e.item = one("gather"), e.place = at("\u5BB4"), e.title = P(u).name + "\u7684" + e.item, line(say2(z, "\u6211\u5728" + e.place + "\u529E" + e.item + "\uFF0C\u60F3\u8BF7" + x + "\u548C" + y + "\u5750\u4E00\u684C\u3002"), say2(y, "\u542C\u8BF4\u6709" + one("food") + "\uFF0C\u80FD\u7ED9\u6211\u7559\u4E2A\u4F4D\u7F6E\u5417\uFF1F"), say2(x, A.duty > 0 ? "\u6211\u5F97\u5148\u628A\u56DE\u6765\u7684\u65F6\u95F4\u5B9A\u597D\u3002" : "\u8981\u662F\u804A\u5F97\u6295\u673A\uFF0C\u665A\u70B9\u56DE\u6765\u884C\u5417\uFF1F"));
      break;
    }
    case "\u516C\u76CA":
      e.item = one("fans"), e.place = at("\u5584"), e.title = e.item, line(say2(z, e.place + "\u7684" + e.item + "\u60F3\u8BF7\u4E24\u540D\u7403\u5458\u51FA\u5E2D\u3002"), say2(x, "\u6211\u80FD\u628A" + y + "\u4E5F\u5E26\u4E0A\u5417\uFF1F"), say2(y, B.direct > 0 ? "\u8BA9\u6211\u4E5F\u4E0A\u53F0\u8BB2\u4E24\u53E5\u3002" : "\u6211\u613F\u610F\u5E2E\u5FD9\uFF0C\u80FD\u522B\u8BA9\u6211\u62FF\u8BDD\u7B52\u5417\uFF1F"));
      break;
    case "\u5174\u8DA3":
      e.item = A.hobby, e.place = at("\u5174"), e.title = "\u573A\u5916\u7684" + e.item + "\u8BFE", line(say2(x, "\u6211\u60F3\u5728" + e.place + "\u529E\u4E00\u6B21" + e.item + "\u4F53\u9A8C\u8BFE\u3002"), say2(y, B.firm > 0 ? "\u80FD\u4E0D\u80FD\u8BA9\u6211\u4E5F\u5F53\u56DE\u4E3B\u6301\u4EBA\uFF1F" : "\u6211\u66FF\u4F60\u62DB\u4EBA\uFF0C\u4E0D\u8FC7\u4F60\u5F97\u6559\u4F1A\u6211\u3002"), say2(z, "\u4E24\u4EBA\u8FDE\u8C01\u5148\u5F00\u573A\u90FD\u6CA1\u5546\u91CF\u597D\u3002"));
      break;
    case "\u91C7\u8BBF":
      e.item = one("media"), e.place = at("\u5A92"), e.title = "\u88AB\u622A\u53BB\u7684\u534A\u53E5\u8BDD", line(e.place + "\uFF0C\u88AB\u95EE\u5230\u201C" + e.item + "\u201D\uFF0C" + x + "\u521A\u63D0\u5230" + y + "\uFF0C\u77ED\u89C6\u9891\u5C31\u65AD\u5728\u8FD9\u91CC\u3002", say2(y, "\u8BC4\u8BBA\u91CC\u90FD\u8BF4\u4F60\u5728\u6324\u5151\u6211\u3002"), say2(x, "\u540E\u9762\u90A3\u53E5\u600E\u4E48\u6CA1\u4EBA\u653E\uFF1F"));
      break;
    case "\u5BB6\u4E8B":
      e.item = one("family"), e.title = "\u660E\u5929\u8BF7\u534A\u5929\u5047", line(say2(x, "\u660E\u5929\u6211\u5F97" + e.item + "\uFF0C\u80FD\u4E0D\u80FD\u8BF7\u534A\u5929\u5047\uFF1F"), say2(y, "\u4ED6\u503C\u7684\u90A3\u73ED\u793E\u533A\u670D\u52A1\uFF0C\u6211\u53EF\u4EE5\u66FF\u4ED6\u3002"));
      break;
    case "\u5A5A\u793C":
      A.weddings++, e.title = "\u5A5A\u5BB4\u548C\u6BD4\u8D5B\u649E\u671F", e.fixture = h.next, line(say2(x, "\u660E\u5929\u662F\u6211\u7684\u5A5A\u793C\uFF0C\u8FD8\u6709\u5BF9" + h.next.other + "\u7684" + h.next.name + "\u3002\u5A5A\u5BB4\u5DF2\u7ECF\u8BA2\u4E86\uFF0C\u6211\u60F3\u8BF7\u5047\u3002"), say2(y, "\u6211\u80FD\u53BB\u63A5\u4ED6\u3002\u53EF\u5835\u5728\u8DEF\u4E0A\u5C31\u96BE\u8BF4\u4E86\u3002"));
      break;
    case "\u8EAB\u4F53":
      e.title = "\u989D\u5916\u7684\u4F11\u606F\u65E5", line(say2(z, x + "\u6700\u8FD1\u8FDE\u7EED\u51FA\u573A" + h.streak + "\u6B21\u3002\u6211\u60F3\u7ED9\u4ED6\u51CF\u4E00\u70B9\u91CF\u3002"), say2(x, comment()), say2(y, "\u8981\u5206\u7EC4\u7684\u8BDD\uFF0C\u6211\u66FF\u4ED6\u8DD1\u4E00\u8D9F\u3002"));
      break;
    case "\u673A\u4F1A":
      e.title = aged ? "\u8001\u5C06\u95EE\u540D\u5355" : "\u4E0B\u4E00\u6B21\u673A\u4F1A", e.facts = { games: games3 }, line(say2(x, "\u6700\u8FD1\u4E94\u573A\u6709\u8D44\u683C\u8E22\u7684\u6BD4\u8D5B\uFF0C\u6211" + (games3 ? "\u53EA\u4E0A\u4E86" + games3 + "\u573A" : "\u4E00\u573A\u90FD\u6CA1\u8E22") + "\u3002" + comment()), say2(z, y + "\u4E5F\u5728\u7ADE\u4E89\u8FD9\u4E2A\u4F4D\u7F6E\u3002")), A.scars[t.boss] && line(say2(x, "\u4E0A\u56DE\u60A8\u7ED9\u4E86\u51C6\u8BDD\uFF0C\u540E\u6765\u6211\u8FD8\u662F\u6CA1\u8E22\u4E0A\u3002"));
      break;
    case "\u7EED\u7EA6":
      e.title = "\u5230\u671F\u524D\u7684\u8C08\u8BDD", line(say2(x, "\u6211\u7684\u5408\u540C\u8FD9\u5B63\u5230\u671F\u3002" + comment()), say2(z, "\u5148\u542C\u542C\u6559\u7EC3\u7684\u610F\u89C1\u3002"));
      break;
    case "\u544A\u522B":
      e.title = "\u7A7A\u51FA\u6765\u7684\u4F4D\u7F6E", e.absent = h.gone, h.gone = null, line(say2(x, P(e.absent).name + "\u79BB\u961F\u4E86\u3002" + comment()), say2(y, "\u8981\u4E0D\u6211\u966A\u4F60\u8054\u7CFB\u4ED6\uFF1F"));
      break;
    case "\u95EA\u5149":
      e.opponent = h.oppo, e.title = h.prevGoals >= 3 ? "\u5E3D\u5B50\u620F\u6CD5\u4E4B\u540E" : h.now.goals === 1 ? "\u8D5B\u5B63\u9996\u7403" : "\u8D5B\u540E\u7559\u5FF5", line("\u5BF9" + h.oppo + "\u4E00\u6218\uFF0C" + x + "\u6253\u8FDB" + h.prevGoals + "\u7403\u3002", say2(x, comment()), say2(y, "\u522B\u5149\u987E\u7740\u62CD\u7167\uFF0C\u7ED9\u6211\u7559\u4E2A\u7B7E\u540D\u3002"));
      break;
    case "\u4F4E\u8C37":
      e.title = "\u627E\u4E0D\u5230\u5C04\u95E8\u7684\u611F\u89C9", line(say2(x, "\u6211\u51FA\u573A\u7684\u6700\u8FD1" + h.dry + "\u573A\u4E00\u4E2A\u90FD\u6CA1\u8FDB\u3002" + comment()), say2(y, "\u8BAD\u7EC3\u5B8C\u6211\u966A\u4F60\u518D\u7EC3\u4E00\u4F1A\u513F\u3002"));
      break;
    case "\u4EA4\u68D2":
      e.title = "\u4E24\u4EE3\u4EBA\u4E00\u8D77\u5907\u6218", line(say2(x, "\u6211" + years(s2, p) + "\u5C81\u4E86\uFF0C\u60F3\u8D81\u8FD8\u5728\u961F\u91CC\uFF0C\u628A\u6211\u7684\u7ECF\u9A8C\u7559\u7ED9" + y + "\u3002"), say2(y, "\u6211\u4EEC\u80FD\u4E0D\u80FD\u4E00\u8D77\u590D\u76D8\uFF1F"));
      break;
    case "\u56DE\u793C":
      e.title = "\u4E00\u4EFD\u8FDF\u6765\u7684\u56DE\u793C", line(say2(z, "\u4E0A\u6B21" + prev.item + "\u90A3\u4EF6\u4E8B\uFF0C\u5927\u5BB6\u8FD8\u8BB0\u5F97" + x + "\u3002\u8FD9\u6B21\u60F3\u8BF7\u4ED6\u6765\u9886\u7EAA\u5FF5\u518C\u3002"), say2(x, "\u4E5F\u7ED9" + y + "\u7559\u4E00\u672C\u5427\u3002"));
      break;
    case "\u7834\u51B0":
      e.title = "\u4E24\u4EBA\u8FD8\u5728\u51B7\u6218", line(say2(z, "\u4E0A\u6B21\u95F9\u5F97\u4E0D\u6109\u5FEB\uFF0C" + x + "\u548C" + y + "\u5230\u73B0\u5728\u90FD\u4E0D\u613F\u610F\u540C\u7EC4\u3002"), say2(y, "\u6211\u60F3\u518D\u627E\u4ED6\u8C08\u4E00\u6B21\u3002")), e.choices[0] = "\u540C\u610F\u52A9\u6559\u7EC4\u7EC7\u548C\u89E3";
      break;
    case "\u8F6C\u4F1A":
      e.title = "\u8981\u6C42\u8F6C\u4F1A", line(say2(x, "\u8DDF" + y + "\u7684\u4E8B\u5230\u73B0\u5728\u4E5F\u6CA1\u89E3\u51B3\u3002" + comment()), say2(z, "\u6211\u9700\u8981\u542C\u542C\u4F60\u4EEC\u7684\u610F\u89C1\u3002"));
      break;
    case "\u5151\u73B0":
      e.title = "\u843D\u7A7A\u7684\u627F\u8BFA", line(say2(x, "\u8BF4\u597D\u7684\u51FA\u573A\u673A\u4F1A\uFF0C\u5230\u6700\u540E\u4E5F\u6CA1\u7B49\u5230\u3002"), say2(y, "\u60A8\u5F53\u65F6\u600E\u4E48\u5B89\u6392\u7684\uFF1F")), e.choices[1] = "\u8BF7\u52A9\u6559\u966A\u540C\u8C08\u8BDD";
      break;
  }
  return contextualise(L, s2, e, h, prev), e;
}
function contextualise(L, s2, e, h, prev) {
  let { a, b, k, c, u, role } = e, A = L.people[a], B = L.people[b], U = L.people[u], x = A.name, y = B.name, z = role + U.name, R = rng("words", a, e.year, e.day, b), pair2 = rel(s2, a, b), p = s2.world.people[a], young = years(s2, p) < 22, back = group(p) < 2, choose2 = (key3, list3) => pool(L, c, "dialogue:" + key3, list3, R), say2 = (n, l) => n + "\uFF1A\u201C" + l + "\u201D", oldest = A.meet.slice().reverse().map((id2) => L.history[id2 - 1]).find((q) => q.a === a && q.b === b || q.b === a && q.a === b), next2 = s2.weeks.flatMap((w) => w.games.filter((g) => g.away != null && [g.home, g.away].includes(c) && !g.result).map((g) => ({ other: s2.world.clubs[c === g.home ? g.away : g.home].name, in: matchDay(w) - e.day })))[0]?.other || "\u4E0B\u4E00\u4E2A\u5BF9\u624B";
  oldest && e.day + e.year * 130 - oldest.day - oldest.year * 130 > 6 && oldest.id !== e.prev && R() < 0.55 && (e.context = oldest.id, e.contextText = "\u4E24\u4EBA\u4E0A\u4E00\u6B21\u4E00\u8D77\u5377\u5165\u7684\u4E8B\u662F\u7B2C" + oldest.year + "\u5B63\u7684\u201C" + oldest.title + "\u201D\u3002");
  let tier = (D, soft, plain, strong) => D < 0 ? soft : D > 0 ? strong : plain, mate = (arr, who2 = y) => {
    e.lines[e.lines.length - 1] = say2(who2, choose2(k, arr));
  };
  switch (k) {
    case "\u673A\u4F1A":
      A.scars[e.coach] && e.lines.pop(), mate([x + "\u60F3\u4E0A\uFF0C\u6211\u4E5F\u60F3\u4E0A\u3002\u8981\u4E0D\u4ECA\u5929\u54B1\u4FE9\u90FD\u542C\u4E2A\u51C6\u8BDD\uFF1F", "\u8981\u662F\u6211\u53BB\u8E22\u522B\u7684\u4F4D\u7F6E\uFF0C\u80FD\u7ED9\u4ED6\u817E\u4E2A\u7A7A\u5417\uFF1F", "\u5BF9\u4E0A" + next2 + "\uFF0C\u6211\u4FE9\u603B\u5F97\u6709\u4E2A\u4EBA\u5148\u7B49\u7740\u3002", "\u8F6E\u5230\u4ED6\u7684\u65F6\u5019\uFF0C\u80FD\u63D0\u524D\u901A\u77E5\u6211\u5417\uFF1F", "\u60A8\u8981\u662F\u6362\u4E86\u6211\uFF0C\u6211\u60F3\u77E5\u9053\u81EA\u5DF1\u5DEE\u5728\u54EA\u513F\u3002", "\u80FD\u4E0D\u80FD\u5148\u628A\u8F6E\u6362\u6392\u51FA\u6765\uFF1F\u6211\u4E5F\u60F3\u51C6\u5907\u3002", "\u60A8\u8981\u8C03\u540D\u5355\u6211\u6CA1\u610F\u89C1\uFF0C\u522B\u5230\u70ED\u8EAB\u624D\u8BF4\u3002", "\u6211\u4EEC\u8E22\u7684\u4F4D\u7F6E\u5DEE\u4E0D\u591A\uFF0C\u6211\u61C2\u4ED6\u3002"]), A.scars[e.coach] && e.lines.push(say2(x, "\u4E0A\u6B21\u90A3\u53E5\u8BDD\uFF0C\u6211\u8BB0\u5230\u540D\u5355\u51FA\u6765\u624D\u6B7B\u5FC3\u3002"));
      break;
    case "\u7EED\u7EA6":
      mate(["\u6211\u5F97\u7ED9\u9635\u5BB9\u91CC\u7684\u65B0\u4EBA\u7559\u51FA\u9884\u7B97\u3002", "\u7EED\u7EA6\u8FD9\u4EF6\u4E8B\uFF0C\u60A8\u89C9\u5F97\u503C\u5F97\u4F18\u5148\u529E\u5417\uFF1F", "\u5148\u8BF4\u597D\uFF0C\u6211\u4E0D\u4F1A\u4E3A\u4E86\u62A2\u7B7E\u5B57\u628A\u5DE5\u8D44\u5F00\u5230\u9884\u7B97\u5916\u3002", "\u4E0B\u8D5B\u5B63\u8FD8\u7528\u5F97\u7740\u4ED6\u5417\uFF1F\u6211\u4EEC\u5F97\u65E9\u70B9\u77E5\u9053\u3002", "\u6211\u80FD\u5750\u4E0B\u6765\u542C\u542C\u4ED6\u7684\u6761\u4EF6\uFF0C\u4F46\u4ECA\u5929\u5B9A\u4E0D\u4E86\u85AA\u6C34\u3002", "\u8981\u7EE7\u7EED\u8C08\uFF0C\u6559\u7EC3\u7EC4\u5F97\u5148\u7ED9\u4E2A\u7528\u4EBA\u6253\u7B97\u3002", "\u5176\u4ED6\u4EBA\u7684\u5408\u540C\u4E5F\u5728\u8C08\uFF0C\u4ED6\u6392\u5728\u524D\u9762\u8FD8\u662F\u540E\u9762\uFF1F", "\u6211\u60F3\u77E5\u9053\uFF0C\u66F4\u8863\u5BA4\u91CC\u6709\u591A\u5C11\u4EBA\u5E0C\u671B\u4ED6\u7559\u4E0B\u3002"], z), pair2 > 0 && e.lines.splice(1, 0, say2(y, "\u4ED6\u60F3\u7559\uFF0C\u6211\u53EF\u4EE5\u966A\u4ED6\u53BB\u8C08\u3002"));
      break;
    case "\u95EA\u5149":
      mate(["\u5148\u522B\u56DE\u66F4\u8863\u5BA4\uFF0C\u5916\u9762\u6709\u4E2A\u5B69\u5B50\u4E00\u76F4\u558A\u4F60\u7684\u540D\u5B57\u3002", "\u7535\u8BDD\u7ED9\u4F60\uFF0C\u5BB6\u91CC\u4EBA\u8FD8\u6CA1\u770B\u591F\u56DE\u653E\u5462\u3002", "\u4F60\u51C6\u5907\u628A\u4ECA\u5929\u7684\u7403\u8863\u9001\u7ED9\u8C01\uFF1F", "\u4F60\u662F\u4E0D\u662F\u8FD8\u6B20\u5927\u5BB6\u4E00\u987F\u5BB5\u591C\uFF1F", "\u7ED9\u4ED6\u4EEC\u8BB2\u8BB2\u4F60\u7EC3\u8FD9\u4E00\u4E0B\u7EC3\u4E86\u591A\u4E45\u3002", "\u6211\u66FF\u5927\u5BB6\u62CD\u5F20\u5408\u5F71\uFF0C\u4F60\u6765\u7AD9\u4E2D\u95F4\u3002", "\u8FD8\u6709\u4E2A\u5C0F\u8BB0\u8005\u7B49\u7740\u4F60\u5462\u3002", "\u8FD9\u573A\u5F55\u50CF\u4F60\u53EF\u5F97\u5B58\u597D\u4E86\u3002", "\u56DE\u53BB\u7684\u5927\u5DF4\u4E0A\uFF0C\u4F60\u6765\u9009\u6B4C\u3002", "\u521A\u624D\u6211\u5DEE\u70B9\u628A\u55D3\u5B50\u558A\u54D1\u4E86\u3002"]), h.lastScoringGap >= 5 && (e.lines[0] += " \u6B64\u524D\u4ED6\u8FDE\u7EED" + h.lastScoringGap + "\u6B21\u51FA\u573A\u6CA1\u8FDB\u7403\u3002");
      break;
    case "\u8EAB\u4F53":
      mate(["\u6211\u66FF\u4ED6\u8DD1\u4E00\u7EC4\u3002", "\u628A\u4ED6\u7684\u52A0\u7EC3\u632A\u7ED9\u6211\u5427\u3002", "\u4E0B\u4E00\u573A\u6211\u80FD\u5E2E\u4ED6\u5206\u62C5\u70B9\u3002", "\u6211\u4E0D\u60F3\u4ED6\u786C\u6491\u5230\u6700\u540E\u3002", "\u8FD9\u4E8B\u5148\u95EE\u95EE\u961F\u533B\uFF0C\u4ED6\u81EA\u5DF1\u80AF\u5B9A\u8BF4\u8FD8\u80FD\u8E22\u3002", "\u4ED6\u613F\u610F\u4F11\u606F\u7684\u8BDD\uFF0C\u6211\u968F\u65F6\u80FD\u8865\u4E0A\u3002", "\u6211\u770B\u4ED6\u8FDE\u6C34\u90FD\u6CA1\u987E\u5F97\u4E0A\u559D\u3002", "\u8BA9\u4ED6\u6B47\u4E00\u6B47\uFF0C\u522B\u628A\u8BAD\u7EC3\u4E5F\u5F53\u6210\u62A2\u4F4D\u7F6E\u3002"]), e.lines[0] = say2(z, x + "\u8FDE\u7740\u8E22\u4E86" + h.streak + "\u573A\u3002" + tier(U.firm, "\u6211\u5EFA\u8BAE\u5C11\u7EC3\u4E00\u7EC4\u3002", "\u4ECA\u5929\u7684\u8BAD\u7EC3\u91CF\u80FD\u5546\u91CF\u4E00\u4E0B\u5417\uFF1F", "\u6211\u5E0C\u671B\u4ED6\u4ECA\u5929\u53EA\u505A\u6062\u590D\u3002"));
      break;
    case "\u4F4E\u8C37":
      mate(["\u7B49\u5176\u4ED6\u4EBA\u8D70\u4E86\uFF0C\u6211\u966A\u4F60\u7EC3\u4E00\u7EC4\u3002", "\u6211\u6765\u7ED9\u4F60\u5582\u7403\uFF0C\u5148\u4ECE\u6700\u7B80\u5355\u7684\u7EC3\u3002", "\u4F60\u603B\u60F3\u7740\u4E0A\u56DE\u6CA1\u8FDB\u7684\u90A3\u4E2A\u7403\u5427\uFF1F", "\u6211\u4EE5\u524D\u4E5F\u6709\u8FC7\u8FD9\u79CD\u65F6\u5019\u3002", "\u54B1\u4EEC\u56DE\u53BB\u628A\u51E0\u573A\u6BD4\u8D5B\u4E00\u8D77\u770B\u4E00\u904D\u3002", "\u522B\u4E00\u8FDB\u66F4\u8863\u5BA4\u5C31\u628A\u624B\u673A\u7FFB\u5230\u8BC4\u5206\u90A3\u4E00\u9875\u3002", "\u4E0B\u573A\u8981\u4E0D\u8981\u8BD5\u8BD5\u6362\u4E2A\u8DD1\u6CD5\uFF1F", "\u665A\u4E0A\u51FA\u53BB\u5403\u70B9\u4E1C\u897F\uFF1F\u522B\u8001\u4E00\u4E2A\u4EBA\u5F85\u7740\u3002"]);
      break;
    case "\u5BB6\u4E8B":
      mate(["\u793E\u533A\u6D3B\u52A8\u90A3\u73ED\uFF0C\u6211\u53EF\u4EE5\u66FF\u4ED6\u53BB\u3002", "\u6211\u7684\u5B89\u6392\u53EF\u4EE5\u5F80\u540E\u632A\u4E00\u632A\u3002", "\u4ED6\u53BB\u5FD9\u5BB6\u91CC\u7684\u4E8B\uFF0C\u6211\u9876\u534A\u5929\u3002", "\u80FD\u628A\u503C\u73ED\u8868\u62FF\u8FC7\u6765\u770B\u770B\u5417\uFF1F", "\u8BA9\u6211\u4FE9\u6362\u4E00\u5929\u503C\u73ED\u884C\u4E0D\u884C\uFF1F", "\u8981\u662F\u80FD\u8D76\u4E0A\u672B\u73ED\u8F66\uFF0C\u6211\u5C31\u80FD\u66FF\u4ED6\u3002", "\u6211\u6765\u9001\u4ED6\u51FA\u95E8\uFF0C\u56DE\u6765\u8FD8\u80FD\u503C\u73ED\u3002", "\u5BB6\u91CC\u7684\u4E8B\u66F4\u8981\u7D27\uFF0C\u522B\u62C5\u5FC3\u6211\u8FD9\u8FB9\u3002"]);
      break;
    case "\u4EA4\u68D2":
      mate(["\u6211\u80FD\u628A\u60A8\u7684\u7B14\u8BB0\u501F\u8D70\u4E00\u665A\u5417\uFF1F", "\u5148\u6559\u6211\u600E\u4E48\u51C6\u5907\u5BF9" + next2 + "\u7684\u6BD4\u8D5B\u5427\u3002", "\u6211\u60F3\u8DDF\u4F60\u5750\u4E00\u8D9F\u5927\u5DF4\uFF0C\u8DEF\u4E0A\u6162\u6162\u804A\u3002", "\u60A8\u5F53\u5E74\u7B2C\u4E00\u573A\u4E5F\u7D27\u5F20\u5417\uFF1F", "\u4E0B\u6B21\u590D\u76D8\uFF0C\u6211\u80FD\u5750\u4F60\u65C1\u8FB9\u5417\uFF1F", "\u53EF\u6211\u6015\u95EE\u591A\u4E86\u803D\u8BEF\u4F60\u8BAD\u7EC3\u3002"]);
      break;
    case "\u91C7\u8BBF":
      mate(["\u540E\u534A\u6BB5\u88AB\u526A\u6389\u4E86\uFF0C\u80FD\u4E0D\u80FD\u627E\u4EBA\u62FF\u5230\u539F\u7247\uFF1F", "\u6211\u660E\u660E\u8BF4\u4E86\u53E5\u597D\u8BDD\uFF0C\u600E\u4E48\u4F20\u6210\u8FD9\u6837\u4E86\uFF1F", "\u6211\u60F3\u518D\u627E\u90A3\u4E2A\u8BB0\u8005\u8BF4\u6E05\u695A\u3002", "\u8C01\u6709\u73B0\u573A\u7684\u5F55\u97F3\uFF1F", "\u8FD9\u56DE\u6211\u771F\u4E0D\u77E5\u9053\u8BE5\u600E\u4E48\u89E3\u91CA\u3002", "\u6211\u4E0D\u60F3\u66FF\u526A\u7247\u5B50\u7684\u4EBA\u80CC\u9505\u3002", "\u6211\u81EA\u5DF1\u53D1\u6BB5\u89C6\u9891\u884C\u4E0D\u884C\uFF1F", "\u60A8\u542C\u542C\u5B8C\u6574\u7684\u90A3\u6BB5\u518D\u8BF4\u3002"], x);
      break;
    case "\u544A\u522B": {
      let n = L.people[e.absent].name;
      mate(["\u8981\u4E0D\u54B1\u4FE9\u7ED9" + n + "\u62E8\u4E2A\u7535\u8BDD\uFF1F", "\u6211\u8FD8\u7559\u7740\u4ED6\u7684\u53F7\u7801\u3002", "\u522B\u4E00\u4E2A\u4EBA\u5750\u7740\u4E86\uFF0C\u8DDF\u6211\u53BB\u5403\u996D\u5427\u3002", "\u4ED6\u8D70\u4E4B\u540E\uFF0C\u65C1\u8FB9\u90A3\u4E2A\u67DC\u5B50\u8FD8\u7A7A\u7740\u3002", "\u4E0B\u6B21\u5BA2\u573A\uFF0C\u4F60\u5750\u6211\u65C1\u8FB9\u5427\u3002", "\u6253\u7ED9\u4ED6\u5427\uFF0C\u8BF4\u4E0D\u5B9A\u4ED6\u4E5F\u7B49\u7740\u5462\u3002", "\u8981\u4E0D\u8981\u66FF\u4ED6\u6536\u597D\u843D\u4E0B\u7684\u4E1C\u897F\uFF1F", "\u6211\u4EEC\u8FD8\u80FD\u7EA6\u4ED6\u4E00\u8D77\u5403\u987F\u996D\u3002", "\u6362\u642D\u6863\u633A\u96BE\uFF0C\u6211\u4E5F\u7ECF\u5386\u8FC7\u3002", "\u4ED6\u8D70\u4E86\uFF0C\u4F60\u6709\u4EC0\u4E48\u4E8B\u4E5F\u53EF\u4EE5\u627E\u6211\u3002"]);
      break;
    }
    case "\u7834\u51B0": {
      let what = prev.item || prev.title || "\u90A3\u6BB5\u91C7\u8BBF";
      e.title = prev.title + "\u4E4B\u540E", e.lines[0] = say2(z, "\u56E0\u4E3A\u2018" + what + "\u2019\u7684\u4E8B\uFF0C" + x + "\u548C" + y + "\u4ECA\u5929\u53C8\u5206\u5F00\u7EC3\u4E86\u3002"), mate(["\u6211\u60F3\u518D\u627E\u4ED6\u8C08\u4E00\u6B21\u3002", "\u6211\u8981\u662F\u8FC7\u53BB\uFF0C\u4ED6\u80FD\u542C\u6211\u8BF4\u5B8C\u5417\uFF1F", "\u6211\u5199\u4E86\u6761\u6D88\u606F\uFF0C\u5220\u4E86\u4E09\u56DE\u3002", "\u8FD9\u4E8B\u4F20\u5F97\u5168\u961F\u90FD\u77E5\u9053\u4E86\u3002", "\u4ED6\u8FDE\u6211\u7684\u8BAD\u7EC3\u642D\u6863\u7533\u8BF7\u90FD\u9000\u56DE\u6765\u4E86\u3002", "\u6211\u80FD\u5F53\u7740\u60A8\u7684\u9762\u548C\u4ED6\u8BF4\u6E05\u695A\u5417\uFF1F", "\u6211\u4E0D\u60F3\u4EE5\u540E\u6BCF\u6B21\u90FD\u5F97\u7ED5\u7740\u8D70\u3002", "\u51B7\u7740\u8138\u4E5F\u4E0D\u662F\u529E\u6CD5\u3002"]);
      break;
    }
    case "\u56DE\u793C":
      e.title = prev.item + "\u7684\u56DE\u793C", mate(["\u7ED9" + y + "\u4E5F\u7559\u4E00\u672C\uFF0C\u597D\u5417\uFF1F", "\u4ED6\u90A3\u4EFD\u6211\u66FF\u4ED6\u62FF\u5427\u3002", "\u90A3\u5929" + y + "\u4E5F\u5728\uFF0C\u6211\u4E0D\u80FD\u4E00\u4E2A\u4EBA\u9886\u3002", "\u80FD\u4E0D\u80FD\u628A\u6211\u4EEC\u4E24\u4E2A\u7684\u540D\u5B57\u90FD\u5199\u4E0A\uFF1F", "\u6211\u60F3\u62C9" + y + "\u4E00\u8D77\u53BB\u3002", "\u8FD8\u6709\u4E00\u672C\u5417\uFF1F\u6211\u60F3\u7ED9" + y + "\u3002", "\u7ED9\u961F\u53CB\u90A3\u672C\u80FD\u7B7E\u4E2A\u540D\u5417\uFF1F", "\u8FD8\u6709\u4EBA\u8BB0\u5F97\u6211\u4EEC\u4FE9\u554A\u3002"], x);
      break;
    case "\u516C\u76CA":
      mate(["\u8BA9\u6211\u8BD5\u8BD5\u4E3B\u6301\uFF1F", "\u5206\u7ED9\u6211\u4E00\u4EF6\u5177\u4F53\u7684\u6D3B\u513F\u5427\u3002", "\u6211\u80FD\u5E26\u4E2A\u76F8\u673A\u53BB\u5417\uFF1F", "\u5148\u8DDF\u6211\u8BF4\u8BF4\u6709\u591A\u5C11\u89C2\u4F17\u3002", "\u80FD\u8BA9\u6211\u81EA\u5DF1\u6311\u4E2A\u642D\u6863\u5417\uFF1F", "\u8981\u63D0\u524D\u51C6\u5907\u53D1\u8A00\u7A3F\u5417\uFF1F", "\u6211\u60F3\u7ED9\u73B0\u573A\u7684\u4EBA\u5E26\u70B9\u5C0F\u793C\u7269\u3002", "\u522B\u5230\u6700\u540E\u53EA\u5269\u7B7E\u540D\u62CD\u7167\u5C31\u597D\u3002"]);
      break;
    case "\u5174\u8DA3":
      e.lines.splice(1, 1), mate(["\u6211\u4E5F\u60F3\u8BD5\u8BD5\uFF0C\u7B2C\u4E00\u8282\u8BA9\u6211\u6765\u4ECB\u7ECD\uFF1F", "\u4F60\u8981\u662F\u80AF\u6559\uFF0C\u6211\u5C31\u5E2E\u4F60\u62DB\u4EBA\u3002", "\u628A\u7B2C\u4E00\u6392\u7ED9\u6211\u7559\u7740\u3002", "\u6211\u8FDE\u6750\u6599\u90FD\u5907\u597D\u4E86\uFF0C\u80FD\u4E00\u8D77\u4E3B\u6301\u5417\uFF1F", "\u6211\u53EF\u4EE5\u66FF\u4F60\u5148\u505A\u4E00\u904D\u793A\u8303\u3002", "\u6211\u62DB\u4E86\u51E0\u4E2A\u4EBA\uFF0C\u80FD\u8BA9\u6211\u5148\u6311\u4E2A\u9898\u5417\uFF1F", "\u8BA9\u6211\u7BA1\u7B7E\u5230\uFF0C\u6211\u6015\u81EA\u5DF1\u5B66\u4E0D\u4F1A\u3002", "\u5927\u5BB6\u5728\u95EE\u7B2C\u4E00\u5802\u8BFE\u51E0\u70B9\u5F00\u59CB\u3002"]);
      break;
    case "\u805A\u9910":
      mate(["\u600E\u4E48\u56DE\u53BB\uFF0C\u60A8\u5B9A\u4E2A\u65F6\u95F4\u3002", "\u660E\u65E9\u8FD8\u6709\u5B89\u6392\u5417\uFF1F\u6211\u6015\u56DE\u6765\u592A\u665A\u3002", "\u80FD\u4E0D\u80FD\u628A\u805A\u4F1A\u7A0D\u5FAE\u63D0\u524D\u4E00\u70B9\uFF1F", "\u6211\u6015\u53BB\u4E86\u5C31\u8D70\u4E0D\u5F00\u4E86\u3002", "\u80FD\u8DDF\u7403\u8FF7\u5750\u4E00\u684C\u7684\u673A\u4F1A\u633A\u96BE\u5F97\u3002", "\u80FD\u5148\u6253\u542C\u4E00\u4E0B\u6563\u5E2D\u65F6\u95F4\u5417\uFF1F", "\u8981\u662F\u5F97\u65E9\u8D70\uFF0C\u6211\u81EA\u5DF1\u8DDF\u4E3B\u4EBA\u89E3\u91CA\u3002", "\u6211\u60F3\u53BB\uFF0C\u5C31\u662F\u4E0D\u60F3\u803D\u8BEF\u4F11\u606F\u3002"], x);
      break;
    case "\u5A5A\u793C":
      mate(["\u8F66\u6211\u6765\u5F00\uFF0C\u8DEF\u4E0A\u5F97\u9884\u7559\u4E00\u5C0F\u65F6\u3002", "\u6211\u53BB\u63A5\u4ED6\uFF0C\u4F46\u4ED6\u5BB6\u91CC\u4EBA\u540C\u610F\u5417\uFF1F", "\u6211\u6709\u8F66\uFF0C\u80FD\u8DD1\u4E00\u8D9F\u3002", "\u6211\u613F\u610F\u966A\u4ED6\u4E0B\u4E86\u5A5A\u8F66\u5C31\u53BB\u96C6\u5408\u3002", "\u6211\u6765\u63A5\u4ED6\uFF0C\u5C31\u6015\u5A5A\u5BB4\u62D6\u592A\u4E45\u3002"]);
      break;
  }
  e.k === "\u7269\u54C1" && e.fight && (e.choices = ["\u628A\u4E24\u4EBA\u5206\u5F00\uFF0C\u5206\u522B\u8C03\u67E5\u5E76\u8981\u6C42\u8865\u6551", "\u4EA4\u7531\u52A9\u6559\u7ACB\u5373\u9694\u79BB\u53CC\u65B9\u5E76\u7EA6\u8C08", "\u6682\u505C\u4E24\u4EBA\u7684\u5408\u7EC3\uFF0C\u5206\u522B\u542C\u53D6\u8BF4\u660E"]);
}
function answerLife(L, s2, e, j) {
  return decide(L, s2, e, () => j);
}
function decide(L, s2, e, choose2) {
  if (!choose2) {
    L.queue.push(e), L.people[e.a].lastAction = L.people[e.b].lastAction = s2.season * 130 + e.day, L.last[e.a + "@" + e.k] = s2.season * 130 + e.day;
    return;
  }
  let P = (i) => L.people[i], { a, b, c, u, k, coach: m, day: d } = e, A = P(a), B = P(b), U = P(u), x = A.name, y = B.name, z = U.name, t = s2.world.clubs[c], callback = choose2({ id: e.id, lines: e.lines.slice(), choices: e.choices.slice(), k, c, a, day: d, title: e.title, coach: m });
  if (!Number.isInteger(callback) || !e.choices[callback]) throw Error("A decision is required");
  let j = e.j = callback;
  e.answer = e.choices[j];
  let rr = rng("resolution", s2.world.seed, e.id, d, a, b), chance = (p2) => rr() < clamp(p2, 0.06, 0.94), trust = rel(s2, a, m), pair2 = rel(s2, a, b), p = 0.54 + 0.07 * trust + 0.07 * pair2 - 0.04 * A.firm + 0.03 * B.care + 0.025 * U.care, ok = chance(p + [0.18, 0.07, -0.14][j]), f = "", again, friends2 = (n) => change(L, s2, e, a, b, n), boss = (n) => change(L, s2, e, a, m, n), official = (n) => change(L, s2, e, a, u, n);
  switch (k) {
    case "\u7269\u54C1": {
      let row2 = rows2.find((w) => w.key === e.row);
      ok ? (f = y + row2.fix + "\u3002" + take([x + "\u6536\u4E0B\u4E86\u8FD9\u4EFD\u6B49\u610F\u3002", x + "\u8BF4\u4E0B\u6B21\u53EF\u4EE5\u5148\u95EE\u4ED6\u3002", "\u4E24\u4E2A\u4EBA\u7EC8\u4E8E\u613F\u610F\u5750\u5230\u4E00\u8D77\u4E86\u3002"], rr), (pair2 < 0 || chance(0.4)) && friends2(1), j === 0 && chance(0.3) && boss(1)) : (f = take([y + "\u575A\u6301\u81EA\u5DF1\u6CA1\u6709\u6076\u610F\u3002", x + "\u4E0D\u63A5\u53D7\u8FD9\u4E2A\u89E3\u91CA\u3002", "\u4E24\u4E2A\u4EBA\u5404\u6267\u4E00\u8BCD\u3002"], rr), friends2(-1), (e.fight || pair2 < 0 || chance(0.49 + 0.1 * A.firm)) && (again = e.fight ? "\u8F6C\u4F1A" : "\u7834\u51B0"));
      break;
    }
    case "\u805A\u9910":
      if (j === 2) {
        f = ok ? z + "\u7ED9\u6559\u7EC3\u4E5F\u7559\u4E86\u5EA7\uFF0C\u4E24\u540D\u7403\u5458\u7167\u5E38\u4F11\u606F\u3002" : z + "\u5ACC\u5B89\u6392\u592A\u8FDF\uFF0C\u9000\u6389\u4E86\u7ED9\u7403\u961F\u7559\u7684\u90A3\u684C\u3002", change(L, s2, e, m, u, ok ? 1 : -1);
        break;
      }
      if (j === 1 && !ok) {
        f = z + "\u6539\u4E0D\u4E86\u9884\u8BA2\uFF0C\u4E24\u4EBA\u6CA1\u53BB\u3002", change(L, s2, e, m, u, -1);
        break;
      }
      ok ? (f = z + "\u548C\u4E24\u4EBA\u5408\u4E86\u5F71\uFF0C" + x + "\u8FD8\u5E2E\u5FD9\u7B7E\u4E86\u4E00\u645E\u7403\u8863\u3002", official(1), again = "\u56DE\u793C") : (f = take(vocab2.night, rr).replaceAll("\u4ED6", x) + "\uFF0C" + x + "\u56DE\u5230\u4F4F\u5904\u5DF2\u662F\u6DF1\u591C\u3002", A.rest = 1, boss(-1));
      break;
    case "\u516C\u76CA":
      j === 2 ? (f = ok ? "\u52A9\u6559\u5E26\u56DE\u4E86\u4E00\u6C93\u5199\u7ED9\u961F\u5458\u7684\u611F\u8C22\u4FE1\u3002" : z + "\u4E34\u65F6\u53E6\u8BF7\u4E86\u5609\u5BBE\u3002", change(L, s2, e, m, u, ok ? 1 : -1)) : ok ? (f = y + "\u987A\u5229\u63A5\u8FC7\u8BDD\u7B52\uFF0C" + x + "\u5E2E\u5FD9\u7167\u987E\u53F0\u4E0B\u7684\u5C0F\u7403\u8FF7\u3002", official(1), again = "\u56DE\u793C") : (f = y + "\u4E34\u65F6\u602F\u573A\uFF0C" + x + "\u72EC\u81EA\u5B8C\u6210\u4E86\u6D3B\u52A8\u3002", change(L, s2, e, b, u, -1));
      break;
    case "\u5174\u8DA3":
      f = ok ? x + "\u6559\u4F1A\u4E86" + y + "\u5165\u95E8\uFF0C\u4E24\u4EBA\u7EA6\u597D\u4EE5\u540E\u4E00\u8D77\u73A9\u3002" : y + "\u4E2D\u9014\u9000\u51FA\uFF0C" + x + "\u53EA\u5F97\u81EA\u5DF1\u6536\u62FE\u573A\u5730\u3002", friends2(ok ? 1 : -1);
      break;
    case "\u91C7\u8BBF":
      f = ok ? "\u5B8C\u6574\u7248\u653E\u51FA\u6765\u4E86\u3002" + y + "\u8FD9\u624D\u77E5\u9053\uFF0C\u540E\u534A\u53E5\u662F\u5728\u5938\u81EA\u5DF1\u3002" : "\u5B8C\u6574\u7248\u6CA1\u627E\u5230\uFF0C" + y + "\u628A\u7FA4\u804A\u9759\u97F3\u4E86\u3002", friends2(ok ? 1 : -1), ok || (again = "\u7834\u51B0");
      break;
    case "\u5BB6\u4E8B":
      f = j === 0 ? y + "\u63A5\u4E0B\u4E86\u503C\u73ED\u3002" + (ok ? x + "\u56DE\u6765\u540E\u4E3B\u52A8\u66FF\u4ED6\u591A\u503C\u4E00\u6B21\u3002" : x + "\u4E34\u65F6\u8FD8\u8981\u591A\u7559\u534A\u5929\u3002") : ok ? x + "\u6362\u597D\u4E86\u503C\u73ED\u65F6\u95F4\u3002" : x + "\u6CA1\u80FD\u8C03\u5F00\u65F6\u95F4\uFF0C\u8BF7\u5BB6\u4EBA\u53E6\u60F3\u529E\u6CD5\u3002", j ? boss(ok ? 1 : -1) : friends2(ok ? 1 : -1);
      break;
    case "\u5A5A\u793C":
      e.leave = j === 0 || !ok, f = e.leave ? x + "\u51B3\u5B9A\u6309\u539F\u8BA1\u5212\u53C2\u52A0\u5A5A\u793C\u3002" : j === 1 ? y + "\u7B54\u5E94\u5F00\u8F66\u63A5\u4ED6\uFF0C\u80FD\u5426\u51FA\u573A\u7B49\u8D5B\u540E\u6838\u5BF9\u3002" : x + "\u548C\u5BB6\u4EBA\u6539\u4E86\u5A5A\u5BB4\u7684\u65F6\u95F4\u3002", e.leave && (A.out = e.fixture.id), boss(j === 0 ? 1 : ok ? 0 : -1), e.track = !0;
      break;
    case "\u8EAB\u4F53":
      f = j === 0 ? x + "\u6539\u505A\u6062\u590D\u8BAD\u7EC3\u3002" : ok ? x + "\u987A\u5229\u5B8C\u6210\u4E86\u8BAD\u7EC3\u3002" : x + "\u6CA1\u80FD\u8DDF\u5B8C\u6700\u540E\u4E00\u7EC4\uFF0C\u961F\u533B\u5EFA\u8BAE\u4E0B\u573A\u5C11\u7528\u4ED6\u3002", !ok && j !== 0 && (A.rest = 1), change(L, s2, e, m, u, j === 0 ? 1 : ok ? 0 : -1);
      break;
    case "\u673A\u4F1A":
      j === 2 ? (f = ok ? x + "\u63A5\u53D7\u4E86\u6559\u7EC3\u7684\u89E3\u91CA\u3002" : x + "\u89C9\u5F97\u673A\u4F1A\u5206\u5F97\u4E0D\u516C\u5E73\u3002", ok || boss(-1)) : (f = "\u7EA6\u5B9A\u6309\u6B63\u5F0F\u6BD4\u8D5B\u51FA\u573A\u8BB0\u5F55\u6838\u5BF9\uFF0C\u505C\u8D5B\u987A\u5EF6\u3002", e.left = j + 1, e.track = !0, A.chance = e.id);
      break;
    case "\u7EED\u7EA6": {
      let ct = s2.world.contracts[a];
      j !== 2 && chance(0.53 + 0.05 * rel(s2, m, u) + 0.03 * U.care + (j === 0 ? 0.08 : 0)) && chance(0.72 + 0.08 * trust + 0.04 * A.care) ? (ct.until = s2.season + 1, f = z + "\u548C" + x + "\u8C08\u59A5\u539F\u85AA\u7EED\u7EA6\u4E00\u5E74\u3002", boss(1)) : (f = j === 2 ? "\u672A\u83B7\u6559\u7EC3\u63A8\u8350\uFF0C\u5408\u540C\u5230\u671F\u518D\u8C08\u3002" : "\u53CC\u65B9\u6682\u65F6\u6CA1\u8C08\u62E2\uFF0C\u7559\u5230\u5B63\u672B\u518D\u8BAE\u3002", j === 2 && !ok && boss(-1), e.review = !0);
      break;
    }
    case "\u544A\u522B":
      f = j === 0 ? ok ? x + "\u7EC8\u4E8E\u62E8\u901A\u4E86\u7535\u8BDD\uFF0C\u628A\u624B\u673A\u4E5F\u9012\u7ED9\u4E86" + y + "\u3002" : "\u7535\u8BDD\u6CA1\u4EBA\u63A5\uFF0C" + y + "\u966A\u4ED6\u5728\u95E8\u53E3\u5750\u4E86\u4E00\u4F1A\u513F\u3002" : j === 1 ? ok ? x + "\u548C" + y + "\u7EA6\u597D\u4E0B\u6B21\u4E00\u8D77\u770B\u6BD4\u8D5B\u5F55\u50CF\u3002" : x + "\u60F3\u5148\u81EA\u5DF1\u9759\u4E00\u9759\u3002" : ok ? x + "\u5199\u4E86\u4E00\u5C01\u544A\u522B\u4FE1\u3002" : x + "\u89C9\u5F97\u6CA1\u4EBA\u5173\u5FC3\u8FD9\u4EF6\u4E8B\u3002", (j === 0 || j === 1 && ok) && friends2(1), j > 0 && boss(ok ? 1 : -1);
      break;
    case "\u95EA\u5149":
      if (j === 0) {
        let item = pool(L, c, "\u7EAA\u5FF5", rows2[3].items, rr);
        A.gear.push({ item, id: e.id, year: e.year }), f = x + "\u9009\u4E86" + item + "\uFF0C\u8BF4\u8981\u597D\u597D\u7559\u7740\u3002", ok && boss(1);
      } else
        f = j === 1 ? ok ? y + "\u4E5F\u8D70\u5230\u955C\u5934\u524D\uFF0C\u548C" + x + "\u4E00\u4EBA\u56DE\u7B54\u4E86\u4E00\u4E2A\u95EE\u9898\u3002" : y + "\u8C22\u7EDD\u51FA\u955C\uFF0C\u7559\u5728\u901A\u9053\u91CC\u7B49\u961F\u53CB\u3002" : ok ? x + "\u7279\u610F\u70B9\u540D\u611F\u8C22\u4E86" + y + "\u3002" : x + "\u53EA\u8BF4\u4E86\u53E5\u611F\u8C22\u5168\u961F\uFF0C\u6CA1\u63D0\u5177\u4F53\u540D\u5B57\u3002", ok && friends2(1);
      break;
    case "\u4F4E\u8C37":
      f = [x + "\u770B\u5B8C\u4E86\u81EA\u5DF1\u51E0\u6B21\u6CA1\u80FD\u5F97\u5206\u7684\u5F55\u50CF\u3002", y + "\u7559\u4E0B\u6765\u966A" + x + "\u7EC3\u5C04\u95E8\u3002", x + "\u72EC\u81EA\u5F85\u4E86\u4E00\u5929\u3002"][j], j === 1 ? friends2(ok ? 1 : 0) : ok && boss(1), e.track = !0;
      break;
    case "\u7834\u51B0":
      f = ok ? y + "\u5148\u5F00\u53E3\u9053\u4E86\u6B49\uFF0C" + x + "\u7B54\u5E94\u56DE\u5230\u540C\u4E00\u7EC4\u3002" : x + "\u4F9D\u7136\u62D2\u7EDD\u548C" + y + "\u540C\u7EC4\u3002", ok ? friends2(1) : rel(s2, a, b) <= -1 && chance(0.16 + 0.08 * A.firm - 0.05 * A.care) && !A.release && (again = "\u8F6C\u4F1A");
      break;
    case "\u8F6C\u4F1A":
      j === 0 && chance(0.56 - 0.05 * U.care) ? (f = z + "\u63A5\u53D7\u4E86\u7533\u8BF7\uFF0C\u540C\u610F\u5728\u5408\u540C\u5C4A\u6EE1\u65F6\u653E\u4EBA\u3002", A.release = { club: c, end: s2.world.contracts[a].until }, boss(1), e.review = !0) : (f = ok ? x + "\u540C\u610F\u6682\u65F6\u7559\u4E0B\u518D\u770B\u770B\u3002" : x + (j === 0 ? "\u4ECD\u7136\u575A\u6301\u79BB\u961F\uFF0C\u8463\u4E8B\u4F1A\u6CA1\u6709\u540C\u610F\u3002" : "\u6CA1\u6709\u64A4\u56DE\u7533\u8BF7\uFF0C\u53CC\u65B9\u8FD8\u6CA1\u8C08\u59A5\u3002"), boss(ok ? 1 : -1));
      break;
    case "\u56DE\u793C":
      f = ok ? x + "\u5E26\u56DE\u4E24\u672C\u7B7E\u540D\u7EAA\u5FF5\u518C\uFF0C\u7ED9\u4E86" + y + "\u4E00\u672C\u3002" : z + "\u53EA\u51C6\u5907\u4E86\u4E00\u672C\uFF0C" + x + "\u628A\u81EA\u5DF1\u7684\u90A3\u672C\u8BA9\u7ED9\u4E86" + y + "\u3002", friends2(1), ok && official(1);
      break;
    case "\u5151\u73B0":
      f = ok ? x + "\u613F\u610F\u518D\u76F8\u4FE1\u6559\u7EC3\u4E00\u6B21\u3002" : x + "\u8BF4\u4EE5\u540E\u53EA\u770B\u6BD4\u8D5B\u540D\u5355\u3002", ok && (boss(1), delete A.scars[m]);
      break;
    case "\u4EA4\u68D2":
      f = ok ? x + "\u628A\u81EA\u5DF1\u505A\u7684\u6BD4\u8D5B\u7B14\u8BB0\u4EA4\u7ED9\u4E86" + y + "\u3002" : x + "\u548C" + y + "\u6CA1\u80FD\u51D1\u5230\u4E00\u4E2A\u5408\u9002\u7684\u65F6\u95F4\u3002", ok && friends2(1);
      break;
  }
  if (k === "\u7269\u54C1" && !ok && again && (f += x + "\u63D0\u51FA\u4E0B\u6B21\u522B\u628A\u4ED6\u4FE9\u5206\u5728\u4E00\u7EC4\u3002"), !f) throw Error("unresolved " + k);
  e.result = f;
  let comb = (id2, M, options) => pool(L, c, "result:" + id2 + ":" + M, options, rng("var", e.id, s2.world.seed));
  k === "\u673A\u4F1A" && e.track && (e.result = j === 0 ? x + "\u8981\u7B49\u4E0B\u4E00\u573A\u540D\u5355\uFF0C\u505C\u8D5B\u987A\u5EF6\u3002" : x + "\u63A5\u53D7\u4E24\u573A\u5185\u51FA\u6218\u4E00\u6B21\u7684\u7EA6\u5B9A\uFF0C\u505C\u8D5B\u4E0D\u7B97\u3002"), k === "\u7269\u54C1" && !ok && (e.result = "\u5173\u4E8E" + e.item + "\u7684\u4E89\u6267\u8FD8\u6CA1\u7ED3\u675F\u3002" + f), k === "\u7834\u51B0" && ok && (e.result = comb(k, 1, [x + "\u91CD\u65B0\u548C" + y + "\u5206\u5230\u4E00\u7EC4\u3002", x + "\u62C9\u5F00\u6905\u5B50\uFF0C\u8BA9" + y + "\u5750\u8FC7\u6765\u3002", y + "\u5148\u8BF4\u4E86\u53E5\u5BF9\u4E0D\u8D77\uFF0C" + x + "\u603B\u7B97\u70B9\u5934\u3002", y + "\u4E3B\u52A8\u548C" + x + "\u642D\u6863\u5B8C\u6210\u4E86\u8BAD\u7EC3\u3002", "\u4E24\u4EBA\u628A\u8BEF\u4F1A\u8BB2\u5F00\uFF0C\u6563\u573A\u65F6" + x + "\u7B49\u4E86" + y + "\u4E00\u4F1A\u513F\u3002"])), k === "\u544A\u522B" && ok && (e.result += comb(k, j, ["\u63D0\u8D77" + L.people[e.absent].name + "\u65F6\uFF0C\u4ED6\u7EC8\u4E8E\u7B11\u4E86\u3002", "\u4ED6\u8FD9\u624D\u80AF\u628A\u544A\u522B\u7684\u8BDD\u53D1\u7ED9" + L.people[e.absent].name + "\u3002", "\u4E34\u8D70\u65F6\uFF0C\u4ED6\u628A\u65E7\u5408\u5F71\u7FFB\u51FA\u6765\u770B\u4E86\u4E00\u6B21\u3002", "\u4ED6\u95EE\u8D77\u4E86\u4E0B\u6B21\u89C1\u9762\u7684\u53EF\u80FD\u3002"])), k === "\u4F4E\u8C37" && j === 1 && (e.result = comb(k, j, [f, x + "\u548C" + y + "\u7EC3\u5230\u6700\u540E\u4E00\u76CF\u706F\u7184\u706D\u3002", y + "\u7ED9" + x + "\u5582\u4E86\u534A\u7B50\u7403\u3002", x + "\u7559\u4E0B" + y + "\u91CD\u7EC3\u4E86\u4E00\u904D\u5C04\u95E8\u52A8\u4F5C\u3002"])), k === "\u5BB6\u4E8B" && j === 0 && ok && (e.result = comb(k, j, [f, x + "\u628A" + y + "\u7684\u540D\u5B57\u8865\u8FDB\u503C\u73ED\u8868\uFF0C\u5199\u4E86\u53E5\u201C\u4E0B\u6B21\u6211\u6765\u201D\u3002", y + "\u503C\u4E86\u534A\u5929\u73ED\uFF0C" + x + "\u56DE\u6765\u65F6\u7ED9\u4ED6\u634E\u4E86\u4E00\u4EFD\u591C\u5BB5\u3002", "\u793E\u533A\u89C1\u5230\u4E86\u66FF\u73ED\u7684" + y + "\u3002" + x + "\u6253\u7535\u8BDD\u9053\u4E86\u8C22\u3002"])), k === "\u8EAB\u4F53" && j === 0 && (e.result = comb(k, j, [f, x + "\u63D0\u524D\u7ED3\u675F\u4E86\u5408\u7EC3\u3002", "\u961F\u533B\u7ED9" + x + "\u6539\u4E86\u4ECA\u5929\u7684\u8BA1\u5212\uFF0C\u53EA\u7559\u4E0B\u62C9\u4F38\u3002", x + "\u5728\u573A\u8FB9\u6162\u8D70\uFF0C\u6CA1\u8DDF\u6700\u540E\u4E00\u7EC4\u3002", "\u961F\u533B\u628A" + x + "\u5E26\u53BB\u4E86\u7406\u7597\u5BA4\u3002"])), k === "\u7EED\u7EA6" && e.review && (e.result += U.firm > 0 ? "\u8463\u4E8B\u957F\u628A\u7B54\u590D\u7559\u5230\u5408\u540C\u7ED3\u675F\u65F6\u3002" : "\u4FF1\u4E50\u90E8\u4ECD\u4FDD\u7559\u8C08\u5224\u4F59\u5730\u3002"), k === "\u56DE\u793C" && ok && (e.result = "\u201C" + L.history[e.prev - 1].item + "\u201D\u7684\u7EAA\u5FF5\u518C\u5230\u4E86\u3002" + f), k === "\u805A\u9910" && ok && j !== 2 && (e.result = "\u5728" + e.place + "\uFF0C" + f), k === "\u5174\u8DA3" && (e.result = e.item + "\u4F53\u9A8C\u8BFE\u7ED3\u675F\u4E86\u3002" + f), k === "\u516C\u76CA" && (e.result = e.item + "\u5F53\u5929\uFF0C" + f), k === "\u91C7\u8BBF" && (e.result = "\u5173\u4E8E\u201C" + e.item + "\u201D\u7684\u91C7\u8BBF\u6709\u4E86\u4E0B\u6587\u3002" + f), k === "\u95EA\u5149" && j > 0 && (e.result = "\u5BF9" + e.opponent + "\u7684\u8FDB\u7403\u4E0A\u4E86\u961F\u5185\u7B80\u62A5\u3002" + f), again && d < 118 && L.calls.push({ due: d + 1 + Math.floor(rr() * 3), parent: e.id, k: again }), e.track && L.open.push(e.id), A.lastAction = s2.season * 130 + d, B.lastAction = A.lastAction, L.last[a + "@" + k] = A.lastAction;
  for (let id2 of [a, b]) P(id2).meet.push(e.id);
  L.history.push(e);
}
function afterMatch(L, s2, c, f, yearDay) {
  let eligible2 = s2.world.clubs[c].shirts, players = f.lineups[c];
  for (let a of eligible2) {
    let q = L.people[a];
    q && (q.out === f.id && delete q.out, q.rest && (q.rest = 0));
  }
  L.open = L.open.filter((id2) => {
    let e = L.history[id2 - 1];
    if (e.c !== c) return !0;
    let a = e.a, A = L.people[a], row2 = players.find((u) => u[0] === a);
    if (e.k === "\u5A5A\u793C") {
      if (e.fixture.id !== f.id) throw Error("different wedding day");
      if (e.leave && row2) throw Error("player on leave played");
      let home2 = c === f.home, score2 = home2 ? [f.result.home, f.result.away] : [f.result.away, f.result.home];
      e.follow = s2.world.clubs[c].name + " " + score2.join("\u6BD4") + " " + e.fixture.other + "\u3002" + A.name + (row2 ? "\u51FA\u573A\u3002" : e.leave ? "\u5728\u529E\u5A5A\u793C\u3002" : "\u6CA1\u6709\u51FA\u573A\u3002");
    } else {
      if (!eligible2.includes(a) || L.elig[a] === !1) return !0;
      if (e.k === "\u673A\u4F1A") {
        if ((e.checks ??= []).push([yearDay, !!row2]), !row2 && --e.left > 0) return !0;
        delete A.chance, row2 ? delete A.scars[e.coach] : A.scars[e.coach] = e.id, change(L, s2, e, a, e.coach, row2 ? 1 : -1), e.follow = A.name + "\u5728\u7EA6\u5B9A\u7684\u7B2C" + e.checks.length + "\u573A" + (row2 ? "\u51FA\u573A\uFF0C\u6559\u7EC3\u5151\u73B0\u627F\u8BFA\u3002" : "\u4ECD\u672A\u51FA\u573A\uFF0C\u6559\u7EC3\u5931\u7EA6\u3002"), !row2 && yearDay < 120 && L.calls.push({ due: yearDay + 1, k: "\u5151\u73B0", parent: id2 });
      } else {
        if (!row2) return !0;
        e.follow = A.name + "\u4E0B\u4E00\u6B21\u51FA\u573A" + (row2[1] ? "\u6253\u8FDB" + row2[1] + "\u7403\u3002" : "\u4ECD\u6CA1\u6709\u8FDB\u7403\u3002");
      }
    }
    return e.followDay = yearDay, !1;
  });
}
function closeLife(L, s2) {
  for (let id2 of L.open) {
    let e = L.history[id2 - 1];
    if (e.k === "\u5A5A\u793C") throw Error("missing fixture");
    e.follow = "\u8D5B\u5B63\u7ED3\u675F\u524D\u6CA1\u6709\u8DB3\u591F\u7684\u540E\u7EED\u51FA\u573A\u8BB0\u5F55\uFF0C\u4E0D\u5224\u5931\u7EA6\u3002", delete L.people[e.a].chance;
  }
  if (L.open = [], L.calls.length) throw Error("lost callback");
  for (let p of Object.values(L.people))
    p.rest = 0, delete p.out;
}
function reviewLife(L, s2) {
  for (let e of L.history) if (e.review && !e.follow && e.year < s2.season) {
    let dest = s2.world.clubs.find((t) => t.shirts.includes(e.a)), ct = s2.world.contracts[e.a];
    if (dest?.id === e.c && e.k === "\u8F6C\u4F1A" && ct?.until >= s2.season && L.people[e.a].release?.end >= s2.season) continue;
    e.follow = dest?.id === e.c ? "\u65B0\u5B63\u4ECD\u5728\u539F\u961F\uFF0C\u5408\u540C\u81F3\u7B2C" + ct.until + "\u5B63\u3002" : dest ? "\u65B0\u5B63\u6CE8\u518C\u5728" + dest.name + "\u3002" : "\u65B0\u8D5B\u5B63\u672A\u5728\u8054\u8D5B\u540D\u5355\u4E2D\u3002", e.reviewYear = s2.season;
  }
}
function dayLife(L, s2, d, H, choose2) {
  let T = s2.season * 130 + d;
  for (let item of L.calls.filter((it) => it.due === d)) {
    let prev = L.history[item.parent - 1], { a, b, c } = prev;
    if (!s2.world.clubs[c].shirts.includes(a) || !s2.world.clubs[c].shirts.includes(b) || item.k === "\u5151\u73B0" && !L.people[a].scars[prev.coach]) continue;
    let k = item.k;
    k === "\u7834\u51B0" && rel(s2, a, b) > 0 || decide(L, s2, scene(L, s2, c, k, a, b, d, H[a], rng(prev.id, T), prev), choose2);
  }
  if (L.calls = L.calls.filter((it) => it.due > d), !(d >= 119))
    for (let t of s2.world.clubs) {
      if (L.focus != null && L.focus !== t.id) continue;
      let c = t.id, team2 = roster(s2, c), R = rng(s2.world.seed, "daily", T, c), booked = t.shirts.some((a) => L.people[a].out), tomorrow = s2.weeks.find((w) => matchDay(w) === d + 1), f = tomorrow?.games.find((g) => g.away != null && [g.home, g.away].includes(c));
      for (let p of team2) {
        let a = p.id, A = L.people[a], h = H[a], age2 = years(s2, p);
        if (L.book?.year === s2.season && L.book.leads.includes(a) && T - (L.lastChapter?.[a] ?? -999) < 8 || A.lastAction > T - 5 || A.chance || A.out || !h) continue;
        let ok = (k2, n = 180) => T - (L.last[a + "@" + k2] ?? -999) > n, can = (k2) => T - (L.last[c + "#" + k2] ?? -999) > 43 && ok(k2), k, bs = team2.filter((v) => v !== p && L.people[v.id].lastAction < T - 3 && !L.people[v.id].out);
        if (!bs.length) continue;
        if (h.gone && d <= 18 && can("\u544A\u522B") && R() < 0.055) k = "\u544A\u522B";
        else if (h.latest === d - 1 && h.prevGoals > 0 && can("\u95EA\u5149") && R() < (h.prevGoals >= 3 ? 0.34 : h.now.goals === 1 ? 0.09 : 0.032)) k = "\u95EA\u5149";
        else if (h.latest === d - 1 && group(p) === 3 && h.dry >= 5 && can("\u4F4E\u8C37") && R() < 0.38) k = "\u4F4E\u8C37";
        else if (h.latest === d - 1 && h.streak >= 6 && can("\u8EAB\u4F53") && R() < 0.072) k = "\u8EAB\u4F53";
        else if (d > 28 && d < 108 && h.last.length >= 5 && (!L.queue || s2.weeks.filter((w) => w.kind === "league" && matchDay(w) >= d && w.games.some((g) => !g.result && [g.home, g.away].includes(c))).length >= 2) && h.last.slice(-5).filter((r) => r.g).length <= 2 && can("\u673A\u4F1A") && R() < 0.013 + 4e-3 * A.firm) k = "\u673A\u4F1A";
        else if (d > 63 && s2.world.contracts[a].until === s2.season && !retiring(s2, p) && can("\u7EED\u7EA6") && R() < 0.014 - 2e-3 * A.aim && !A.release) k = "\u7EED\u7EA6";
        else if (f && d > 0 && !booked && !t.shirts.some((id2) => L.people[id2].out) && !A.weddings && age2 >= 22 && age2 <= 36 && group(p) !== 0 && !ban(s2, tomorrow.kind, c, t.shirts.indexOf(a) + 1) && can("\u5A5A\u793C") && R() < 82e-5) {
          let dest = f.home === c ? f.away : f.home;
          h.next = { id: f.id, other: s2.world.clubs[dest].name, name: tomorrow.kind === "league" ? "\u8054\u8D5B" : "\u676F\u8D5B" }, k = "\u5A5A\u793C";
        } else if (age2 >= 32 && can("\u4EA4\u68D2") && R() < 3e-3) k = "\u4EA4\u68D2";
        else if (R() < 15e-4 && (k = take(["\u7269\u54C1", "\u7269\u54C1", "\u7269\u54C1", "\u7269\u54C1", "\u805A\u9910", "\u5174\u8DA3", "\u516C\u76CA", "\u5BB6\u4E8B", "\u91C7\u8BBF"], R), !ok(k, k === "\u7269\u54C1" ? 200 : 320) || T - (L.last[c + "#" + k] ?? -999) < (k === "\u7269\u54C1" ? 22 : 45) || k === "\u5BB6\u4E8B" && f || k === "\u805A\u9910" && tomorrow))
          continue;
        if (!k || (k === "\u4EA4\u68D2" && (bs = bs.filter((v) => years(s2, v) <= 22 && group(v) === group(p))), k === "\u673A\u4F1A" && (bs = bs.filter((v) => group(v) === group(p))), !bs.length)) continue;
        let fresh = bs.filter((v) => !A.meet.slice(-4).some((id2) => L.history[id2 - 1].k === k && L.history[id2 - 1].actors.includes(v.id)));
        fresh.length && (bs = fresh);
        let b = take(bs, R).id, e = scene(L, s2, c, k, a, b, d, h, R);
        L.last[c + "#" + k] = T, decide(L, s2, e, choose2);
      }
    }
}

// src/game/competition/director-events.js
function draw(key3) {
  let z = 2166136261;
  for (let c of String(key3)) z = Math.imul(z ^ c.charCodeAt(0), 16777619);
  return z ^= z >>> 16, z = Math.imul(z, 2146121005), z ^= z >>> 15, z = Math.imul(z, 2221713035), z ^= z >>> 16, (z >>> 0) / 4294967296;
}
var say = (id2, text) => ({ id: id2, text }), move = (code, text, result) => ({ code, text, result }), weight = (a, score2) => {
  let win, n = -1 / 0;
  for (let v of a) {
    let s2 = score2(v);
    s2 > n && (win = v, n = s2);
  }
  return win;
}, bound = (v) => Math.min(0.94, Math.max(0.07, v));
function room(b, F, date) {
  let { seed, team: team2, y, people, coach, squad } = F, ids = Object.keys(squad).filter((i) => squad[i][0] === team2 && people[i] && !people[i].out), D = b.stagecraft ??= { used: {}, ties: {}, log: [], serial: 0 };
  if (D.year !== y) {
    D.year = y, D.series = [], D.briefs = [], D.warm = 0, D.cast = [], D.medium = [], D.recent = [], D.log = D.log.filter((x) => y - x.y < 5);
    for (let [k, v] of Object.entries(D.used)) y - v > 12 && delete D.used[k];
  }
  let rnd = (k) => draw([seed, y, team2, date, k].join("|")), name = (i) => people[i]?.name || F.names[i] || b.people[i]?.name, rel2 = (i, j) => F.rel(i, j) || 0, age2 = (i) => squad[i]?.[2], role = (i) => squad[i]?.[1], last = (k) => y - (D.used[k] ?? -99), take2 = (list3, key3, f = (v) => v[0], gap = 5) => weight(list3, (v) => rnd(key3 + ":" + f(v)) * 2 - Math.max(0, gap - last(key3 + "/" + f(v))) * 3), remember2 = (k, v) => D.used[k + "/" + v] = y, castScore = (i, k) => rnd(k + i) * 3 - (D.cast.slice(-3).includes(i) ? 6 : 0) - D.cast.filter((x) => x === i).length * 1.25, side = (a, goal = "rival", except = []) => weight(ids.filter((i) => i !== a && !except.includes(i)), (i) => {
    let p = people[i], same = role(i) === role(a);
    return castScore(i, goal + a) + (goal === "ally" ? rel2(a, i) * 1.6 + p.care * 0.33 : goal === "rival" ? -rel2(a, i) + (same ? 1 : 0) + p.firm * 0.36 : p.direct * 0.33);
  }), staff = [F.fan, F.assistant, F.chair, F.doctor];
  return { D, F, b, ids, staff, coach, rnd, name, rel: rel2, age: age2, role, last, take: take2, remember: remember2, castScore, side, P: (id2) => people[id2], date };
}
function mark(C, key3, a, z) {
  let { D, remember: remember2 } = C;
  D.serial++, D.cast.push(a, z), D.recent.push(key3), remember2("story", key3);
}
function evidence(C, m) {
  let { b, F, ids, D, age: age2, role, name: N, rnd, castScore, last } = C, at = (i) => m.us.find((r) => r[0] === i), ns = [], add = (i, k, text, base, goals, who2 = null, source = null) => {
    if (!ids.includes(i)) return;
    let A = C.P(i), urgency = base + castScore(i, "case") + rnd(k + i) * 2.4 - (D.series.some((v) => v.a === i) ? 10 : 0) - (D.series.some((v) => v.fact === k) ? 7 : 0) - (last("lead/" + k) < 2 ? 2.2 : 0);
    ns.push({ i, k, text, urgency, goals, who: who2, source });
  };
  for (let a of ids) {
    let p = b.people[a], n = N(a), r = at(a), q = b.inYear[a], g = r?.[1] || 0;
    !r && p.apps.length >= 3 && p.apps.slice(-3).every((v) => !v) && add(a, "missing", n + "\u8FDE\u7EED\u4E09\u573A\u6CA1\u51FA\u573A\u3002", 4.8, ["attention", "proof", "defy"]), !r && q.matches > 0 && add(a, "dropped", n + "\u672C\u5B63\u5DF2\u7ECF\u8E22\u4E86" + q.matches + "\u573A\uFF0C\u8FD9\u573A\u6CA1\u4E0A\u3002", 3, ["proof", "defy", "freedom"]), r && p.apps.length >= 3 && p.apps.slice(-3, -1).every((v) => !v) && add(a, "return", n + "\u8FDE\u7740\u4E24\u573A\u6CA1\u4E0A\uFF0C\u4ECA\u5929\u7EC8\u4E8E\u8E22\u4E0A\u4E86\u3002", 5, ["attention", "proof", "luck"]), g && p.priorDry >= 4 && add(a, "dry", n + "\u6B64\u524D\u8FDE\u7EED" + p.priorDry + "\u6B21\u51FA\u573A\u6CA1\u8FDB\u7403\uFF0C\u4ECA\u5929\u6253\u7834\u4E86\u8FDB\u7403\u8352\u3002", 6, ["luck", "defy", "credit"]), g && p.oldOpp?.[m.op] && add(a, "nemesis", n + "\u53C8\u653B\u7834\u4E86" + F.clubs[m.op] + "\u7684\u7403\u95E8\uFF0C\u4E0A\u56DE\u662F\u5728\u7B2C" + p.oldOpp[m.op].y + "\u5B63\u3002", 5, ["attention", "defy", "credit"]), g && p.g === g && add(a, "first", n + "\u4ECA\u5929\u7B2C\u4E00\u6B21\u5728\u4F60\u624B\u4E0B\u8FDB\u7403\u3002", 5.5, ["credit", "luck", "attention"]), g >= 2 && add(a, "many", n + "\u4ECA\u5929\u4E00\u573A\u8FDB\u4E86" + g + "\u4E2A\u3002", 5.4, ["credit", "attention", "luck"]), g && add(a, "score", n + "\u4ECA\u5929\u4E3A\u7403\u961F\u8FDB\u4E86" + g + "\u7403\u3002", 3.9, ["attention", "credit", "freedom"]), r?.[2] && add(a, "pass", n + "\u4ECA\u5929\u9001\u51FA\u4E86" + r[2] + "\u6B21\u52A9\u653B\u3002", 4.2, ["credit", "proof", "freedom"]), r && role(a) === 3 && p.dry >= 4 && add(a, "striker", n + "\u5DF2\u7ECF\u8FDE\u7EED" + p.dry + "\u6B21\u51FA\u573A\u6CA1\u8FDB\u7403\u4E86\u3002", 4.9, ["proof", "defy", "luck"]), r && role(a) === 0 && add(a, m.g[1] ? "leak" : "clean", n + "\u4ECA\u5929\u5B88\u95E8\uFF0C\u7403\u961F" + (m.g[1] ? "\u4E22\u4E86" + m.g[1] + "\u7403\u3002" : "\u4E00\u7403\u6CA1\u4E22\u3002"), 4, m.g[1] ? ["proof", "luck", "defy"] : ["credit", "luck", "freedom"]), r && p.matches % 25 === 0 && add(a, "record", "\u8FD9\u662F" + n + "\u5728\u4F60\u624B\u4E0B\u7B2C" + p.matches + "\u6B21\u51FA\u573A\u3002", 7, ["credit", "attention", "freedom"]), r && p.matches === 1 && add(a, "new", age2(a) + "\u5C81\u7684" + n + "\u7B2C\u4E00\u6B21\u4E3A\u4F60\u51FA\u573A\u3002", 4.5, ["attention", "proof", "luck"]), r && q.matches >= 4 && add(a, "regular", n + "\u5DF2\u7ECF\u51FA\u573A" + q.matches + "\u6B21\uFF0C\u672C\u8D5B\u5B63\u7403\u961F\u4E00\u5171\u8E22\u4E86" + b.games.length + "\u573A\u3002", 2, ["freedom", "credit", "attention"]), r && add(a, "age", age2(a) + "\u5C81\u7684" + n + "\u4ECA\u5929\u8E22\u4E86\u672C\u8D5B\u5B63\u7B2C" + q.matches + "\u573A\u6BD4\u8D5B\u3002", 1, ["freedom", "proof", "attention"]);
  }
  for (let d of b.draft) {
    let g = m.them.find((r) => r[0] === d.id)?.[1];
    d.y >= F.y || !g || !at(d.a) || add(d.a, "draft", "\u7B2C" + d.y + "\u5B63\u9009\u79C0\u65F6\uFF0C\u4F60\u9009\u4E86" + N(d.a) + "\uFF0C\u540C\u8F6E\u6CA1\u9009" + N(d.id) + "\u3002\u4ECA\u5929" + N(d.id) + "\u66FF\u5BF9\u624B\u8FDB\u4E86" + g + "\u7403\u3002", 11, ["defy", "proof"]);
  }
  for (let v of F.acts.slice(-30))
    v.k === "\u673A\u4F1A" && last("promise/" + v.y + "-" + v.a) > 10 && v.fo?.includes("\u6559\u7EC3\u5931\u7EA6") && at(v.a) && add(v.a, "promise", "\u7B2C" + v.y + "\u5B63\uFF0C\u4F60\u6CA1\u5151\u73B0\u7ED9" + N(v.a) + "\u7684\u51FA\u573A\u627F\u8BFA\u3002\u4ECA\u5929\u4ED6\u4E0A\u573A\u4E86\u3002", 7, ["defy", "proof"], null, v.y), v.k === "\u7269\u54C1" && last("resent/" + v.y + "-" + v.a) > 10 && v.fight && ids.includes(v.b) && ids.includes(v.a) && v.a !== v.b && C.rel(v.a, v.b) <= 0 && add(v.a, "resent", "\u7B2C" + v.y + "\u5B63\uFF0C" + N(v.a) + "\u548C" + N(v.b) + "\u66FE\u4E3A" + (v.item || "\u4E00\u4EF6\u79C1\u4EBA\u7269\u54C1") + "\u52A8\u8FC7\u624B\u3002\u4E24\u4EBA\u5230\u73B0\u5728\u90FD\u4E0D\u4EB2\u8FD1\u3002", 6, ["defy", "proof"], v.b, v.y);
  for (let u of D.log.filter((v) => !v.spent && v.y < F.y && ids.includes(v.loser) && ids.includes(v.winner)))
    C.rel(u.loser, u.winner) > 0 || !at(u.loser) || add(u.loser, "grudge", "\u7B2C" + u.y + "\u5B63\uFF0C" + N(u.loser) + "\u8F93\u7ED9" + N(u.winner) + "\uFF0C\u6309\u7EA6" + u.penalty + "\u3002\u4ECA\u5929\u4E24\u4EBA\u53C8\u5728\u66F4\u8863\u5BA4\u78B0\u4E0A\u4E86\u3002", 7.7, ["defy", "proof"], u.winner);
  let chosen = weight(ns, (v) => v.urgency);
  return chosen?.source && C.remember(chosen.k, chosen.source + "-" + chosen.i), chosen;
}
function contest(C, m) {
  let { D, b, F, rnd, name: N, rel: rel2, P, side, role, staff, last, remember: remember2 } = C, fact = evidence(C, m);
  if (!fact) return;
  let { i: a, k } = fact, A = P(a), x = N(a), motive = weight(fact.goals, (g) => rnd(g + "need") * 2.8 + { attention: A.direct, credit: A.aim, proof: A.firm, freedom: -A.duty, defy: -A.care, luck: -A.direct }[g] * 0.56 - (D.series.some((v) => v.motive === g) ? 2.4 : 0)), z = fact.who || side(a, motive === "luck" ? "ally" : motive === "attention" ? "joker" : "rival");
  if (!z) return;
  let Z = P(z), y = N(z), pair2 = rel2(a, z), actors = { a, z, x, y, A, Z, pair: pair2, motive, fact }, claim = initiative(C, actors), eligible2 = [
    ["challenge", Z.firm * 0.36 - pair2 * 0.27 + (motive === "proof" || motive === "defy" ? 1 : 0)],
    ["share", Z.care * 0.45 + pair2 * 0.45 + (motive === "credit" ? 0.65 : 0)],
    ["hijack", Z.direct * 0.46 + Z.aim * 0.38 - Z.care * 0.2],
    ["veto", Z.duty * 0.35 - Z.direct * 0.25 + (motive === "luck" ? 1 : 0)],
    ["trade", Z.aim * 0.36 + Z.firm * 0.24 + (motive === "freedom" ? 0.7 : 0)],
    ["tease", Z.direct * 0.35 + pair2 * 0.22 + (motive === "attention" ? 0.6 : 0)]
  ].filter(([g]) => !(g === "share" && pair2 < 0) && !(g === "hijack" && pair2 > 1)), response2 = weight(eligible2, ([g, v]) => v + rnd("response" + g) * 2.1 - (D.series.some((s2) => s2.response === g) ? 3.8 : 0) - (last("reaction/" + claim.kind + g) < 4 ? 2 : 0))[0], official = weight(staff, (i) => {
    let o = P(i);
    return rnd("judge" + i) * 1.8 + 0.26 * o.firm + 0.18 * rel2(i, z) + (claim.public && i === F.fan ? 0.6 : 0) - (D.series.at(-1)?.official === i ? 1.5 : 0);
  }), u = N(official), job = F.jobs[official], test = challenge(C, a, z, motive, claim), other = stake(C, claim, actors), info = { ...actors, official, u, job, test, claim, other, response: response2 }, { mode, shape, title, lines, choices, participants, helper } = playOut(C, info), key3 = shape + "/" + claim.id;
  remember2("choice", choices[1].code), ["swap", "stake", "rescue"].includes(mode) && remember2("forfeit", other.id), remember2("test", test.kind);
  let arc = { mode, fact: k, motive, a, z, response: response2, official, shape, base: claim.kind, condition: test.kind };
  if (D.series.push(arc), remember2("lead", k), remember2("reaction", claim.kind + response2), k === "grudge") for (let u2 of D.log) u2.loser === a && u2.winner === z && (u2.spent = !0);
  return mark(C, key3, a, z), {
    a,
    b: z,
    key: key3,
    family: "conflict",
    title,
    recall: fact.text,
    lines,
    choices,
    later: !0,
    participants,
    plan: { mode, helper, a, z, official, claim, response: response2, test, other, motive, shape, fact: k, job, pair: pair2 },
    audit: arc
  };
}
var spaces = {
  screen: [
    ["\u5927\u5C4F\u5E55\u5F52\u8C01", "\u4E0B\u573A\u8D5B\u540E\u7684\u5927\u5C4F\u5E55", "\u653E\u4E00\u6BB5\u81EA\u5DF1\u526A\u7684\u4E2A\u4EBA\u96C6\u9526", "\u653E\u4E00\u6BB5\u5728\u8BAD\u7EC3\u4E2D\u88AB\u7A7F\u88C6\u7684\u6162\u52A8\u4F5C", "\u770B\u53F0\u4E0A\u7684\u5B69\u5B50\u9F50\u58F0\u8981\u6C42\u5012\u56DE\u53BB\u518D\u770B\u4E00\u904D\u3002"],
    ["\u5C01\u9762\u4EBA\u7269", "\u4E0B\u4E00\u671F\u961F\u520A\u7684\u5C01\u9762", "\u767B\u4E00\u5F20\u81EA\u5DF1\u7684\u5168\u8EAB\u7167", "\u767B\u4E00\u5F20\u5C0F\u65F6\u5019\u7F3A\u95E8\u7259\u7684\u7167\u7247", "\u62A5\u644A\u628A\u8FD9\u4E00\u671F\u6446\u5728\u4E86\u6700\u663E\u773C\u7684\u4F4D\u7F6E\uFF0C\u8FDE\u627E\u96F6\u90FD\u7528\u5B83\u538B\u7740\u3002"],
    ["\u7403\u8FF7\u7FA4\u91CC\u7684\u65B0\u5934\u50CF", "\u5B98\u65B9\u7403\u8FF7\u7FA4\u7684\u5934\u50CF", "\u6362\u6210\u81EA\u5DF1\u7684\u8BC1\u4EF6\u7167", "\u6362\u6210\u81EA\u5DF1\u7761\u7740\u65F6\u7684\u7167\u7247", "\u7FA4\u91CC\u5F00\u59CB\u6709\u4EBA\u7167\u7740\u5934\u50CF\u753B\u8868\u60C5\u5305\u3002"],
    ["\u4E00\u6761\u7F6E\u9876", "\u4FF1\u4E50\u90E8\u8D26\u53F7\u7684\u7F6E\u9876\u4F4D\u7F6E", "\u6302\u4E00\u6BB5\u81EA\u5DF1\u6A21\u4EFF\u6559\u7EC3\u7684\u77ED\u7247", "\u6302\u4E00\u6BB5\u81EA\u5DF1\u5B66\u961F\u6B4C\u8DD1\u8C03\u7684\u5F55\u97F3", "\u8BC4\u8BBA\u533A\u6700\u5FD9\u7684\u4EBA\u662F\u6559\u7EC3\u672C\u4EBA\u3002"],
    ["\u8C01\u6709\u8D44\u683C\u5F53\u53CD\u9762\u6559\u6750", "\u4E0B\u6B21\u6218\u672F\u8BFE\u7684\u5F00\u573A\u4E94\u5206\u949F", "\u8BB2\u81EA\u5DF1\u8DD1\u8FC7\u7684\u6700\u6F02\u4EAE\u7684\u4E00\u6761\u7EBF\u8DEF", "\u8BB2\u81EA\u5DF1\u6BD4\u8D5B\u91CC\u6700\u4E22\u4EBA\u7684\u4E00\u6B21\u5931\u8BEF", "\u52A9\u6559\u628A\u6559\u6848\u5408\u4E0A\u4E86\u3002\u540E\u6392\u7B2C\u4E00\u6B21\u6709\u4EBA\u4E3B\u52A8\u8BB0\u8D77\u4E86\u7B14\u8BB0\u3002"],
    ["\u5BA3\u4F20\u7247\u6700\u540E\u4E09\u79D2", "\u65B0\u5BA3\u4F20\u7247\u7684\u6700\u540E\u4E09\u79D2", "\u671D\u955C\u5934\u7728\u4E2A\u773C\uFF0C\u987A\u4FBF\u4EAE\u51FA\u81EA\u5DF1\u7684\u7535\u8BDD\u53F7\u7801\u540E\u56DB\u4F4D", "\u5BF9\u7740\u955C\u5934\u7528\u4E09\u79CD\u53E3\u97F3\u8BF4\u5BF9\u4E0D\u8D77", "\u526A\u8F91\u5E08\u95EE\u80FD\u4E0D\u80FD\u5355\u72EC\u526A\u6210\u9884\u544A\u7247\u3002"],
    ["\u961F\u5FBD\u65C1\u8FB9\u7684\u7A7A\u4F4D", "\u7403\u961F\u5927\u5DF4\u4FA7\u9762\u90A3\u5757\u7A7A\u767D", "\u8D34\u4E00\u5F20\u81EA\u5DF1\u7684\u5DE8\u5E45\u7167\u7247", "\u8D34\u4E00\u5F20\u81EA\u5DF1\u521A\u7761\u9192\u7684\u7167\u7247", "\u53F8\u673A\u7B2C\u4E00\u6B21\u53D1\u73B0\uFF0C\u6D17\u8F66\u4E5F\u80FD\u5F15\u6765\u4E00\u7FA4\u4EBA\u62CD\u7167\u3002"],
    ["\u5DE8\u5E45\u6A2A\u5E45", "\u4E3B\u770B\u53F0\u552F\u4E00\u83B7\u51C6\u6302\u6A2A\u5E45\u7684\u4F4D\u7F6E", "\u6302\u81EA\u5DF1\u7684\u6F2B\u753B\u8096\u50CF", "\u6302\u4E00\u5E45\u81EA\u5DF1\u753B\u7684\u5168\u961F\u8096\u50CF", "\u7403\u8FF7\u4F1A\u62FF\u7740\u671B\u8FDC\u955C\u4E89\u8BBA\u4E86\u534A\u4E2A\u5C0F\u65F6\u3002"]
  ],
  voice: [
    ["\u4EA4\u51FA\u8BDD\u7B52", "\u8D5B\u540E\u7684\u73B0\u573A\u8BDD\u7B52", "\u7528\u89E3\u8BF4\u8154\u5938\u81EA\u5DF1\u4E00\u5206\u949F", "\u7528\u7F8E\u58F0\u5531\u5B8C\u961F\u6B4C", "\u97F3\u54CD\u5E08\u8BF4\u4ED6\u7B2C\u4E00\u6B21\u89C1\u5230\u6709\u4EBA\u5728\u6563\u573A\u540E\u5F80\u56DE\u8D70\u3002"],
    ["\u591C\u73ED\u4E3B\u64AD", "\u7403\u961F\u6DF1\u591C\u7535\u53F0\u7684\u4E00\u671F\u8282\u76EE", "\u6311\u51FA\u81EA\u5DF1\u6700\u559C\u6B22\u7684\u5341\u6761\u7403\u8FF7\u7559\u8A00\u4EB2\u81EA\u8BFB", "\u8BFB\u5B8C\u7403\u8FF7\u5199\u7ED9\u81EA\u5DF1\u7684\u5341\u6761\u5410\u69FD", "\u7535\u53F0\u7535\u8BDD\u4E00\u76F4\u5360\u7EBF\u3002\u6700\u5148\u6253\u8FDB\u6765\u7684\u662F\u4ED6\u5988\u3002"],
    ["\u7535\u68AF\u91CC\u4E5F\u8EB2\u4E0D\u6389", "\u57FA\u5730\u7535\u68AF\u91CC\u7684\u63D0\u793A\u97F3", "\u7528\u81EA\u5DF1\u7684\u58F0\u97F3\u7ED9\u6BCF\u5C42\u697C\u62A5\u7AD9", "\u7528\u64AD\u97F3\u8154\u5FF5\u4E00\u904D\u98DF\u5802\u83DC\u5355", "\u597D\u51E0\u4E2A\u961F\u53CB\u5F00\u59CB\u722C\u697C\u68AF\u3002"],
    ["\u9192\u9192\uFF0C\u8981\u8FDF\u5230\u4E86", "\u5168\u961F\u4F4F\u9152\u5E97\u65F6\u7684\u53EB\u65E9\u94C3", "\u5F55\u4E00\u6BB5\u81EA\u5DF1\u914D\u97F3\u7684\u8FDB\u7403\u89E3\u8BF4", "\u5F55\u4E00\u6BB5\u81EA\u5DF1\u626E\u516C\u9E21\u6253\u9E23\u7684\u58F0\u97F3", "\u961F\u533B\u8BF4\uFF0C\u6700\u8FD1\u5927\u5BB6\u90FD\u62A2\u5728\u95F9\u949F\u4E4B\u524D\u8D77\u5E8A\u4E86\u3002"],
    ["\u4E00\u53E5\u5E7F\u544A\u8BCD", "\u8D5E\u52A9\u5546\u7559\u7ED9\u7403\u961F\u7684\u5E7F\u64AD\u65F6\u6BB5", "\u7ED9\u81EA\u5DF1\u7684\u7406\u53D1\u5E97\u5E08\u5085\u6253\u5E7F\u544A", "\u6F14\u4E00\u904D\u6D17\u53D1\u6C34\u5E7F\u544A\u91CC\u7684\u4E24\u4E2A\u89D2\u8272", "\u8D5E\u52A9\u5546\u6CA1\u60F3\u5230\uFF0C\u7403\u8FF7\u4F1A\u6253\u6765\u7535\u8BDD\u7D22\u8981\u539F\u7248\u5F55\u97F3\u3002"],
    ["\u6700\u540E\u4E00\u9996\u6B4C", "\u56DE\u7A0B\u5927\u5DF4\u97F3\u54CD\u7684\u6700\u540E\u4E00\u9996\u6B4C", "\u653E\u4E00\u9996\u81EA\u5DF1\u5F55\u7684\u5355\u66F2", "\u6E05\u5531\u4E00\u904D\u7AE5\u5E74\u52A8\u753B\u7247\u7684\u4E3B\u9898\u66F2", "\u53F8\u673A\u62D2\u7EDD\u63D0\u4F9B\u8F66\u8F7D\u5F55\u97F3\uFF0C\u7406\u7531\u662F\u4ED6\u4E5F\u8DDF\u5531\u4E86\u3002"]
  ],
  rule: [
    ["\u8FDF\u5230\u4E00\u5206\u949F", "\u4E0B\u5468\u7684\u8FDF\u5230\u5904\u7F5A", "\u8BA9\u8FDF\u5230\u7684\u4EBA\u626E\u6210\u88C1\u5224\u7ED9\u5168\u961F\u9053\u6B49", "\u7ED9\u6BCF\u4E2A\u8FDF\u5230\u7684\u4EBA\u914D\u4E00\u6BB5\u51FA\u573A\u97F3\u4E50", "\u4ECE\u90A3\u5929\u8D77\uFF0C\u961F\u53CB\u4EEC\u63D0\u524D\u5341\u5206\u949F\u5230\u9F50\uFF0C\u4E13\u7B49\u6700\u540E\u4E00\u4E2A\u4EBA\u3002"],
    ["\u5927\u5DF4\u7B2C\u4E00\u6392", "\u4E0B\u4E00\u6B21\u5BA2\u573A\u7684\u5927\u5DF4\u5EA7\u6B21", "\u6309\u978B\u7801\u5927\u5C0F\u6392\u5EA7", "\u8BA9\u6700\u7231\u6253\u547C\u565C\u7684\u4E24\u4E2A\u4EBA\u5750\u4E00\u8D77", "\u53F8\u673A\u5728\u524D\u6392\u9ED8\u9ED8\u7ED9\u81EA\u5DF1\u7559\u4E86\u526F\u8033\u585E\u3002"],
    ["\u8BAD\u7EC3\u8BFE\u6539\u540D", "\u4E0B\u6B21\u5206\u7EC4\u8BAD\u7EC3\u7684\u961F\u540D", "\u7528\u81EA\u5DF1\u7684\u4E24\u4E2A\u7EF0\u53F7\u7ED9\u4E24\u961F\u547D\u540D", "\u7528\u6700\u8FD1\u8F93\u8FC7\u7684\u4E24\u4E2A\u5C0F\u6E38\u620F\u547D\u540D", "\u52A9\u6559\u5FF5\u5230\u4E00\u534A\uFF0C\u51B3\u5B9A\u8FD8\u662F\u53D1\u4E24\u8272\u80CC\u5FC3\u7B97\u4E86\u3002"],
    ["\u79F0\u547C\u95EE\u9898", "\u4E0B\u6B21\u66F4\u8863\u5BA4\u91CC\u7684\u79F0\u547C", "\u8BA9\u5927\u5BB6\u4E92\u76F8\u79F0\u547C\u5BF9\u65B9\u4E3A\u8001\u677F", "\u8BA9\u5927\u5BB6\u6309\u513F\u65F6\u7684\u7EF0\u53F7\u53EB\u4EBA", "\u8FD8\u6CA1\u5230\u4E2D\u5348\uFF0C\u961F\u52A1\u5DF2\u7ECF\u5199\u4E86\u5F20\u5BF9\u7167\u8868\u8D34\u5728\u95E8\u53E3\u3002"],
    ["\u65B0\u6697\u53F7", "\u4E0B\u4E00\u6B21\u7403\u961F\u5408\u5F71\u7684\u53E3\u4EE4", "\u8BA9\u5168\u961F\u9F50\u58F0\u558A\u81EA\u5DF1\u7684\u540D\u5B57", "\u8BA9\u5168\u961F\u9F50\u58F0\u62A5\u51FA\u65E9\u9910\u5403\u4E86\u4EC0\u4E48", "\u6444\u5F71\u5E08\u6CA1\u6309\u5FEB\u95E8\uFF0C\u5149\u987E\u7740\u542C\u4E86\u3002"],
    ["\u5E78\u8FD0\u989C\u8272", "\u4E0B\u4E00\u6B21\u51FA\u53D1\u65F6\u7684\u7740\u88C5\u8981\u6C42", "\u8BA9\u6240\u6709\u4EBA\u6234\u540C\u4E00\u79CD\u989C\u8272\u7684\u5E3D\u5B50", "\u8BA9\u6BCF\u4E2A\u4EBA\u7A7F\u4E24\u53EA\u4E0D\u540C\u989C\u8272\u7684\u889C\u5B50", "\u95E8\u53E3\u4FDD\u5B89\u6570\u4E86\u4E24\u904D\uFF0C\u624D\u786E\u8BA4\u6765\u7684\u771F\u662F\u804C\u4E1A\u961F\u3002"],
    ["\u996D\u524D\u89C4\u77E9", "\u4E0B\u4E00\u6B21\u805A\u9910\u7684\u5F00\u573A\u89C4\u77E9", "\u8BA9\u6BCF\u4E2A\u4EBA\u5148\u5938\u53F3\u8FB9\u7684\u4EBA\u4E00\u53E5", "\u8BA9\u6240\u6709\u4EBA\u7528\u4E00\u53E5\u8BDD\u8BC4\u4EF7\u81EA\u5DF1\u7684\u7403\u6280", "\u670D\u52A1\u5458\u7B2C\u4E09\u6B21\u6765\u95EE\u5230\u5E95\u80FD\u4E0D\u80FD\u4E0A\u83DC\u3002"]
  ],
  treat: [
    ["\u4ECA\u5929\u8C01\u70B9\u83DC", "\u4E0B\u6B21\u5168\u961F\u805A\u9910\u7684\u83DC\u5355", "\u70B9\u4E00\u684C\u53EA\u6709\u4E00\u9053\u83DC\u7684\u5168\u5E2D", "\u7167\u7740\u81EA\u5DF1\u5C0F\u65F6\u5019\u7684\u98DF\u8C31\u70B9\u83DC", "\u961F\u533B\u8981\u8D70\u4E86\u83DC\u5355\uFF0C\u8BF4\u6B21\u65E5\u79F0\u91CD\u524D\u5F97\u5148\u6709\u4E2A\u5FC3\u7406\u51C6\u5907\u3002"],
    ["\u5927\u5DF4\u5F80\u54EA\u5F00", "\u4E0B\u4E00\u6B21\u56E2\u5EFA\u7684\u76EE\u7684\u5730", "\u5E26\u5168\u961F\u53BB\u5BC6\u5BA4\u9003\u8131", "\u5E26\u5168\u961F\u53BB\u5B66\u63D2\u82B1", "\u8463\u4E8B\u957F\u95EE\u53D1\u7968\u4E0A\u80FD\u4E0D\u80FD\u5199\u56E2\u961F\u6218\u672F\u7814\u8BA8\u3002"],
    ["\u5348\u4F11\u4E0D\u5B89\u9759", "\u4E0B\u6B21\u5348\u4F11\u7684\u6D3B\u52A8\u5BA4", "\u5F00\u4E00\u573A\u53EA\u8BB8\u7528\u95E8\u5C06\u8E22\u524D\u950B\u7684\u6E38\u620F\u6BD4\u8D5B", "\u529E\u4E00\u573A\u9650\u65F6\u62FC\u56FE\u5927\u8D5B", "\u6700\u540E\u6765\u50AC\u5927\u5BB6\u5F52\u961F\u7684\u52A9\u6559\u4E5F\u6CA1\u5FCD\u4F4F\uFF0C\u5750\u4E0B\u73A9\u4E86\u4E00\u5C40\u3002"],
    ["\u7A7A\u7740\u7684\u6A71\u7A97", "\u4FF1\u4E50\u90E8\u5546\u5E97\u7684\u4E00\u683C\u6A71\u7A97", "\u5C55\u51FA\u81EA\u5DF1\u6536\u85CF\u7684\u76D7\u7248\u7403\u661F\u5361", "\u5C55\u51FA\u961F\u53CB\u4EEC\u5C0F\u65F6\u5019\u7684\u624B\u5DE5\u4F5C\u54C1", "\u5E97\u5458\u6302\u4E86\u5757\u724C\u5B50\uFF0C\u53CD\u590D\u89E3\u91CA\u8FD9\u6279\u4E1C\u897F\u771F\u7684\u4E0D\u5356\u3002"],
    ["\u66F4\u8863\u5BA4\u88C5\u4FEE\u6743", "\u66F4\u8863\u5BA4\u91CC\u65B0\u7A7A\u51FA\u6765\u7684\u5899", "\u753B\u4E00\u5F20\u81EA\u5DF1\u7684\u5DE8\u5E45\u81EA\u753B\u50CF", "\u753B\u4E00\u5F20\u4ECE\u66F4\u8863\u5BA4\u5230\u98DF\u5802\u7684\u6218\u672F\u56FE", "\u7B2C\u4E8C\u5929\uFF0C\u5899\u8FB9\u591A\u4E86\u4E2A\u4E13\u95E8\u8BA9\u4EBA\u5408\u7167\u7684\u811A\u5370\u6807\u8BB0\u3002"],
    ["\u90A3\u534A\u5929\u5047", "\u4E0B\u4E2A\u4F11\u606F\u65E5\u7684\u81EA\u613F\u6D3B\u52A8", "\u7EC4\u7EC7\u4E00\u573A\u9493\u9C7C\u6BD4\u8D5B", "\u5E26\u4EBA\u53BB\u53C2\u52A0\u5E7F\u573A\u821E\u6BD4\u8D5B", "\u62A5\u540D\u8868\u4E0A\u7B2C\u4E00\u4E2A\u7B7E\u5B57\u7684\u662F\u5E73\u65E5\u6700\u4E25\u8083\u7684\u961F\u533B\u3002"]
  ],
  chore: [
    ["\u6D88\u5931\u7684\u94A5\u5319", "\u5668\u6750\u5BA4\u7684\u503C\u65E5\u8F6E\u73ED", "\u8BF7\u4EBA\u66FF\u81EA\u5DF1\u6574\u7406\u4E00\u56DE\u5668\u6750", "\u8BF7\u4EBA\u66FF\u81EA\u5DF1\u6570\u4E00\u56DE\u8BAD\u7EC3\u7403", "\u961F\u52A1\u62FF\u7740\u4E00\u4E32\u94A5\u5319\u7AD9\u5728\u95E8\u53E3\u7B49\u4EA4\u63A5\u3002"],
    ["\u8BB2\u6218\u672F\u7684\u4EBA", "\u4E0B\u6B21\u8D5B\u540E\u590D\u76D8\u7684\u767D\u677F\u8BB0\u5F55", "\u627E\u4EBA\u66FF\u81EA\u5DF1\u6284\u6218\u672F\u56FE", "\u8BA9\u4EBA\u66FF\u81EA\u5DF1\u64E6\u5E72\u51C0\u6240\u6709\u767D\u677F", "\u52A9\u6559\u5728\u767D\u677F\u4E0A\u753B\u4E86\u4E00\u4E2A\u6BD4\u5E73\u65F6\u590D\u6742\u4E09\u500D\u7684\u89D2\u7403\u6218\u672F\u3002"],
    ["\u6253\u5305\u5E26\u8D70", "\u4E0B\u4E00\u6B21\u51FA\u53D1\u524D\u7684\u884C\u674E\u8F6E\u73ED", "\u627E\u4EBA\u66FF\u81EA\u5DF1\u7ED9\u5168\u961F\u7684\u884C\u674E\u79F0\u91CD", "\u8BF7\u4EBA\u66FF\u81EA\u5DF1\u8D34\u597D\u5168\u961F\u7684\u884C\u674E\u7B7E", "\u961F\u52A1\u8BA4\u771F\u63D0\u9192\uFF0C\u5DE5\u4F5C\u4EBA\u5458\u7684\u7BB1\u5B50\u4E5F\u7B97\u5728\u5185\u3002"],
    ["\u5168\u961F\u7684\u5496\u5561", "\u4E0B\u6B21\u5496\u5561\u8F6E\u73ED", "\u8BA9\u4EBA\u66FF\u81EA\u5DF1\u53BB\u4E70\u5168\u961F\u7684\u5496\u5561", "\u8BF7\u4EBA\u66FF\u81EA\u5DF1\u628A\u5341\u51E0\u676F\u5496\u5561\u9001\u5230\u5404\u5C4B", "\u961F\u533B\u9012\u6765\u4E00\u5F20\u7EB8\uFF0C\u5149\u662F\u725B\u5976\u5C31\u5206\u4E86\u56DB\u79CD\u3002"],
    ["\u70B9\u540D\u518C", "\u4E0B\u6B21\u65E9\u4E0A\u7684\u70B9\u540D\u5DEE\u4E8B", "\u8BF7\u4EBA\u66FF\u81EA\u5DF1\u4E3E\u7740\u5587\u53ED\u53EB\u4EBA\u8D77\u5E8A", "\u8BF7\u4EBA\u66FF\u81EA\u5DF1\u6328\u4E2A\u6572\u95E8\u53EB\u9192\u961F\u53CB", "\u94A5\u5319\u8FD8\u6CA1\u4EA4\u63A5\uFF0C\u8D70\u5ECA\u6700\u8FDC\u90A3\u95F4\u5C31\u6302\u51FA\u4E86\u8BF7\u52FF\u6253\u6270\u3002"]
  ]
}, prices = [
  ["\u5B66\u9E2D\u5B50\u8D70\u5B8C\u7403\u5458\u901A\u9053", "\u8D70\u5230\u62D0\u89D2\u65F6\u78B0\u4E0A\u6765\u62CD\u5E7F\u544A\u7684\u5409\u7965\u7269\u3002\u4E24\u53EA\u9E2D\u5B50\u4E92\u76F8\u70B9\u4E86\u70B9\u5934\u3002"],
  ["\u7A7F\u5409\u7965\u7269\u670D\u53BB\u4FBF\u5229\u5E97\u4E70\u6C34", "\u6536\u94F6\u5458\u8BA9\u4ED6\u6458\u5934\u5957\u6838\u5BF9\u4F1A\u5458\uFF0C\u4ED6\u8BF4\u90A3\u5C31\u4E0D\u8981\u79EF\u5206\u4E86\u3002"],
  ["\u5F53\u4E00\u5929\u961F\u533B\u7684\u52A9\u7406", "\u961F\u533B\u5148\u6559\u4ED6\u600E\u4E48\u6495\u80F6\u5E26\u3002\u7EC3\u4E86\u4E00\u4E0A\u5348\uFF0C\u684C\u817F\u7F20\u597D\u4E86\u3002"],
  ["\u5728\u98DF\u5802\u7ED9\u5168\u961F\u6253\u996D", "\u4ED6\u6253\u996D\u7684\u624B\u7A33\u5F97\u60CA\u4EBA\uFF0C\u5E73\u65F6\u624B\u6296\u7684\u5E08\u5085\u5728\u65C1\u8FB9\u770B\u5B8C\u4E86\u5168\u7A0B\u3002"],
  ["\u628A\u624B\u673A\u94C3\u58F0\u6362\u6210\u6559\u7EC3\u7684\u8BAD\u8BDD", "\u4E0B\u5348\u7535\u8BDD\u54CD\u4E86\u3002\u534A\u4E2A\u66F4\u8863\u5BA4\u9F50\u5237\u5237\u7AD9\u4E86\u8D77\u6765\u3002"],
  ["\u7A7F\u6B63\u88C5\u7ED9\u5168\u961F\u9001\u65E9\u9910", "\u9152\u5E97\u9886\u73ED\u95EE\u4ED6\u665A\u4E0A\u80FD\u4E0D\u80FD\u518D\u6765\u4E00\u73ED\u3002"],
  ["\u5728\u7403\u8FF7\u5546\u5E97\u5F53\u534A\u5929\u5BFC\u8D2D", "\u7B2C\u4E00\u4E2A\u987E\u5BA2\u5C31\u95EE\uFF0C\u80FD\u4E0D\u80FD\u628A\u80CC\u540E\u7684\u540D\u5B57\u6D17\u6389\u518D\u4FBF\u5B9C\u70B9\u3002"],
  ["\u7ED9\u8BAD\u7EC3\u573A\u7684\u6BCF\u4E2A\u7403\u6253\u6C14", "\u4ED6\u62B1\u7740\u6C14\u7B52\u95EE\u52A9\u6559\uFF0C\u80FD\u4E0D\u80FD\u5148\u628A\u660E\u5929\u7684\u8BAD\u7EC3\u6539\u6210\u957F\u8DD1\u3002"],
  ["\u7ED9\u961F\u670D\u7EE3\u53F7\u7801", "\u4ED6\u628A\u7B2C\u4E00\u4EF6\u4E3E\u8D77\u6765\u770B\u4E86\u4E00\u773C\uFF0C\u95EE\u80FD\u4E0D\u80FD\u5148\u4ECE\u4E00\u53F7\u7EC3\u8D77\u3002"],
  ["\u7ED9\u7403\u961F\u5927\u5DF4\u6D17\u8F66", "\u4ED6\u64E6\u5B8C\u7B2C\u4E00\u9762\uFF0C\u53F8\u673A\u628A\u8F66\u5F00\u5230\u592A\u9633\u5E95\u4E0B\uFF0C\u6307\u4E86\u6307\u53E6\u4E00\u9762\u3002"],
  ["\u7ED9\u6BCF\u4F4D\u961F\u53CB\u753B\u5F20\u8096\u50CF", "\u961F\u53CB\u4EEC\u6700\u540E\u9760\u7403\u8863\u53F7\u7801\u8BA4\u51FA\u4E86\u81EA\u5DF1\u3002"],
  ["\u7528\u64AD\u97F3\u8154\u6717\u8BFB\u4E00\u9875\u6218\u672F\u7B14\u8BB0", "\u542C\u5230\u7B2C\u4E09\u904D\u201C\u6CE8\u610F\u8EAB\u540E\u201D\uFF0C\u4FDD\u5B89\u56DE\u4E86\u4E24\u6B21\u5934\u3002"],
  ["\u5728\u8BAD\u7EC3\u573A\u7ED9\u961F\u53CB\u6491\u4E00\u56DE\u906E\u9633\u4F1E", "\u4ED6\u8BA4\u771F\u7814\u7A76\u4E86\u534A\u5929\u592A\u9633\u7684\u4F4D\u7F6E\uFF0C\u8BF4\u8FD9\u6BD4\u76EF\u4EBA\u8FD8\u96BE\u3002"],
  ["\u4E3B\u6301\u4E00\u6B21\u57FA\u5730\u7684\u5931\u7269\u62DB\u9886", "\u4ED6\u8BA4\u9886\u4E86\u4E00\u628A\u4F1E\u3001\u4E24\u53EA\u889C\u5B50\u548C\u4E00\u5F20\u8FC7\u671F\u534A\u5E74\u7684\u5065\u8EAB\u5361\u3002"],
  ["\u53BB\u7403\u8FF7\u4F1A\u5F53\u4E00\u56DE\u9F13\u624B", "\u7403\u8FF7\u4F1A\u7ED9\u4ED6\u53D1\u4E86\u4E24\u6839\u9F13\u69CC\uFF0C\u53C8\u7ED9\u8EAB\u8FB9\u6240\u6709\u4EBA\u53D1\u4E86\u8033\u585E\u3002"],
  ["\u7ED9\u5168\u961F\u7684\u7403\u978B\u91CD\u65B0\u7A7F\u978B\u5E26", "\u6700\u540E\u4E24\u53CC\u978B\u7684\u4E3B\u4EBA\u7AD9\u5728\u4E00\u65C1\uFF0C\u8C01\u4E5F\u4E0D\u6562\u8BF4\u81EA\u5DF1\u60F3\u8981\u4EA4\u53C9\u7CFB\u6CD5\u3002"],
  ["\u8BF7\u5168\u961F\u559D\u4E00\u8F6E\u5976\u8336", "\u4ED6\u4E00\u8FB9\u4ED8\u6B3E\u4E00\u8FB9\u95EE\uFF0C\u80FD\u4E0D\u80FD\u628A\u73CD\u73E0\u4E5F\u6309\u7C92\u62A5\u9500\u3002"],
  ["\u7ED9\u5168\u961F\u62CD\u4E00\u7EC4\u8BC1\u4EF6\u7167", "\u4ED6\u558A\u4E86\u4E09\u904D\u522B\u7B11\u3002\u7B2C\u56DB\u904D\u81EA\u5DF1\u5148\u7B11\u4E86\u3002"],
  ["\u8D1F\u8D23\u7ED9\u961F\u52A1\u62CE\u4E00\u5929\u5305", "\u961F\u52A1\u4E34\u65F6\u628A\u5305\u6362\u6210\u4E86\u5E26\u8F6E\u5B50\u7684\u884C\u674E\u7BB1\uFF0C\u7B97\u662F\u624B\u4E0B\u7559\u60C5\u3002"],
  ["\u7528\u811A\u63A8\u7740\u7403\u53BB\u4E70\u83DC", "\u83DC\u644A\u8001\u677F\u5148\u4F38\u811A\u628A\u7403\u505C\u4E86\uFF0C\u518D\u95EE\u4ED6\u8981\u51E0\u65A4\u3002"],
  ["\u53BB\u7ED9\u793E\u533A\u8D5B\u5F53\u4E00\u6B21\u8FB9\u88C1", "\u4ED6\u4E3E\u65D7\u4E4B\u540E\u624D\u53D1\u73B0\uFF0C\u4E24\u8FB9\u6559\u7EC3\u90FD\u662F\u81EA\u5DF1\u961F\u7684\u7403\u8FF7\u3002"],
  ["\u65E9\u5230\u4E00\u5C0F\u65F6\u6446\u8BAD\u7EC3\u7528\u7684\u6807\u5FD7\u789F", "\u52A9\u6559\u8D76\u5230\u7684\u65F6\u5019\uFF0C\u6807\u5FD7\u789F\u6446\u6210\u4E86\u4E00\u53EA\u751F\u6C14\u7684\u732B\u3002"],
  ["\u7ED9\u961F\u52A1\u5199\u4E00\u9996\u85CF\u5934\u8BD7", "\u961F\u52A1\u8BFB\u4E86\u4E09\u904D\uFF0C\u628A\u6BCF\u884C\u7B2C\u4E00\u4E2A\u5B57\u8FDE\u8D77\u6765\u5FF5\uFF0C\u662F\u201C\u4E0B\u56DE\u522B\u627E\u6211\u201D\u3002"],
  ["\u5728\u57FA\u5730\u95E8\u53E3\u7AD9\u4E00\u73ED\u8FCE\u5BBE\u5C97", "\u8463\u4E8B\u957F\u7ECF\u8FC7\u65F6\uFF0C\u4ED6\u6761\u4EF6\u53CD\u5C04\u558A\u4E86\u4E00\u58F0\u6B22\u8FCE\u4E0B\u6B21\u5149\u4E34\u3002"]
];
function initiative(C, o) {
  let { D, rnd, last, remember: remember2, take: take2 } = C, kinds = { attention: ["screen", "voice", "treat"], proof: ["screen", "voice", "rule"], defy: ["voice", "rule", "screen"], luck: ["rule", "treat"], freedom: ["chore", "treat", "rule"], credit: ["treat", "voice", "screen", "chore"] }[o.motive], kind = weight(kinds, (k) => rnd("object" + k) * 2 + Math.min(10, Math.max(...spaces[k].map((v) => last("asset/" + v[0])))) * 4 - D.series.filter((s2) => s2.base === k).length * 2.6 - (last("desire/" + o.motive + k) < 3 ? 1 : 0)), [title, asset, first2, second, detail] = take2(spaces[kind], "asset", (v) => v[0], 10);
  remember2("asset", title), remember2("desire", o.motive + kind);
  let pub = kind === "screen" || kind === "voice", ask = kind === "chore" ? "\u8F6E\u5230\u6211\u503C\u65E5\u4E86\u3002\u6211\u60F3" + first2 + "\u3002" : "\u80FD\u628A" + asset + "\u4EA4\u7ED9\u6211\u5417\uFF1F\u6211\u60F3" + first2 + "\u3002";
  return { kind, title, id: title, asset, first: first2, second, detail, public: pub, ask };
}
function stake(C, claim, o) {
  let [action, detail] = C.take(prices, "forfeit", (v) => v[0], 9);
  return { id: action, do: action, detail };
}
function challenge(C, a, z, motive, claim) {
  let { D, F, b, rnd, role, name: N, remember: remember2 } = C, x = N(a), y = N(z), rules = [
    ["win", "\u4E0B\u573A\u5168\u961F\u5F97\u8D62\u3002"],
    ["two", "\u4E0B\u573A\u7403\u961F\u81F3\u5C11\u8FDB\u4E24\u4E2A\u3002"],
    ["clean", "\u4E0B\u573A\u5168\u961F\u4E0D\u80FD\u4E22\u7403\u3002"],
    ["lead", "\u4E0B\u573A\u54B1\u4EEC\u8981\u8D62\u4E24\u4E2A\u7403\u4EE5\u4E0A\u3002"],
    ["draw", "\u4E0B\u573A\u6211\u8D4C\u7403\u961F\u4E0D\u4F1A\u8F93\u3002"],
    ["both", "\u4E0B\u573A\u54B1\u4FE9\u90FD\u5F97\u4E0A\u573A\u3002"],
    ["play", "\u4E0B\u573A\u6211\u5F97\u4E0A\u573A\uFF0C\u66FF\u8865\u4E5F\u7B97\u3002"]
  ];
  role(a) !== 0 && rules.push(["score", "\u4E0B\u573A\u6211\u5F97\u8FDB\u7403\u3002"], ["use", "\u4E0B\u573A\u6211\u5F97\u8FDB\u7403\u6216\u8005\u52A9\u653B\u3002"]), role(a) === 0 && rules.push(["guard", "\u4E0B\u573A\u6211\u5F97\u51FA\u573A\uFF0C\u800C\u4E14\u7403\u961F\u4E0D\u80FD\u4E22\u7403\u3002"]), role(z) !== 0 && role(a) !== 0 && rules.push(["rival", "\u4E0B\u573A\u6211\u5F97\u6BD4\u4F60\u8FDB\u5F97\u591A\u3002"]);
  let [kind, raw] = C.take(rules, "test", (v) => v[0], 2), line = raw.replace("\u54B1\u4FE9", x + "\u548C" + y).replace("\u6211\u5F97\u6BD4\u4F60", x + "\u5F97\u6BD4" + y).replace("\u6211\u5F97", x + "\u5F97").replace("\u6211\u8D4C\u7403\u961F\u4E0D\u4F1A\u8F93", "\u7403\u961F\u4E0D\u80FD\u8F93");
  return { kind, line };
}
function verdict(t, m, o) {
  let { a, z } = o, arow = m.us.find((v2) => v2[0] === a), brow = m.us.find((v2) => v2[0] === z), [u, v] = m.g, win = u > v || u === v && m.pen === o.team, lose = u < v || u === v && m.pen != null && m.pen !== o.team, pass = { win, two: u >= 2, clean: !v, lead: u - v >= 2, draw: !lose, both: arow && brow, play: arow, score: arow?.[1], use: arow && (arow[1] || arow[2]), guard: arow && !v, rival: (arow?.[1] || 0) > (brow?.[1] || 0) }[t.kind], desc = ["score", "use", "guard", "rival", "play", "both"].includes(t.kind) ? o.x + (arow ? "\u4E0A\u573A\uFF0C\u8FDB\u7403" + arow[1] + "\u3001\u52A9\u653B" + arow[2] : "\u6CA1\u51FA\u573A") + (["both", "rival"].includes(t.kind) ? "\uFF0C" + o.y + (brow ? "\u4E0A\u573A\uFF0C\u8FDB\u7403" + brow[1] : "\u6CA1\u51FA\u573A") : "") + "\u3002" : m.pen != null && u === v ? "\u70B9\u7403\u5927\u6218" + (win ? "\u8D62\u4E86\u3002" : "\u8F93\u4E86\u3002") : "";
  return { pass: !!pass, desc };
}
function playOut(C, o) {
  let { D, F, rnd, remember: remember2, rel: rel2, P, name: N } = C, { a, z, x, y, claim: q, motive, official: u, job, test, other: p, response: r } = o, subject = job + N(u), isWork = q.kind === "chore", A = P(a), B = P(z), op = P(u), intent = [];
  function bid(name, score2, ok = !0) {
    ok && intent.push([name, score2 + rnd("try" + name) * 2.5 - D.series.filter((v) => v.mode === name).length * 12 - (C.last("method/" + motive + name) < 4 ? 1.2 : 0)]);
  }
  bid("expose", B.direct * 0.35 + op.aim * 0.32 + (r === "tease" ? 0.7 : 0), q.public), bid("compete", B.aim * 0.33 + (r === "hijack" ? 1 : 0), !isWork), bid("organize", B.duty * 0.3 + op.firm * 0.21 + (r === "veto" ? 0.8 : 0), !q.public), bid("swap", B.aim * 0.25 + op.care * 0.25 + (r === "trade" ? 0.8 : 0)), bid("stake", B.firm * 0.23 + (r === "challenge" ? 0.9 : 0) + (motive === "proof" ? 0.6 : 0)), bid("ruse", B.direct * 0.33 - A.care * 0.15 + (r === "tease" ? 0.75 : 0), !isWork), bid("rescue", op.care * 0.4 + rel2(a, z) * 0.4 + (r === "share" ? 1 : 0), rel2(a, z) >= 0);
  let mode = weight(intent, (v) => v[1])[0], request2 = q.ask, lines = [], ideas = [], option = (...args) => ideas.push(move(...args)), sponsor = job === "\u8463\u4E8B\u957F" ? "\u8463\u4E8B\u4F1A" : job === "\u7403\u8FF7\u4F1A\u4EE3\u8868" ? "\u7403\u8FF7\u4F1A" : job === "\u961F\u533B" ? "\u533B\u52A1\u5BA4" : "\u6559\u7EC3\u7EC4", reasons = { luck: "\u4ED6\u8BA4\u5B9A\u8FD9\u6837\u80FD\u7ED9\u7403\u961F\u8F6C\u8FD0\u3002", defy: y + "\u521A\u62FF\u8FD9\u4EF6\u4E8B\u6316\u82E6\u4E86\u4ED6\uFF0C\u4ED6\u51B3\u5B9A\u6273\u56DE\u4E00\u57CE\u3002", credit: "\u4ED6\u60F3\u8DDF\u4F60\u8BA8\u4E00\u6B21\u5956\u52B1\u3002", freedom: "\u4ED6\u60F3\u62FF\u7403\u573A\u4E0A\u7684\u8868\u73B0\u6362\u70B9\u65B9\u4FBF\u3002", attention: "\u4ED6\u4E0D\u60F3\u4E0B\u6B21\u805A\u5149\u706F\u53C8\u843D\u5728\u522B\u4EBA\u8EAB\u4E0A\u3002", proof: "\u4ED6\u60F3\u8BA9\u961F\u53CB\u770B\u770B\uFF0C\u81EA\u5DF1\u8FD8\u6709\u672C\u4E8B\u3002" }, lead = { luck: "\u6211\u7B97\u8FC7\u4E86\uFF0C\u6362\u4E2A\u89C4\u77E9\u80FD\u8F6C\u8FD0\u3002", defy: "\u4F60\u7B49\u7740\uFF0C\u6211\u4E5F\u6709\u4E3B\u610F\u3002", credit: "\u6559\u7EC3\uFF0C\u6211\u60F3\u6311\u4E2A\u5956\u52B1\u3002", freedom: "\u6211\u60F3\u8DDF\u60A8\u5546\u91CF\u4EF6\u5C0F\u4E8B\u3002", attention: "\u4E0B\u6B21\u80FD\u8BA9\u6211\u9732\u4E2A\u8138\u5417\uFF1F", proof: "\u6211\u60F3\u4E89\u53E3\u6C14\u3002" }, intro = motive === "defy" ? y + "\u521A\u62FF\u8FD9\u4EF6\u4E8B\u6316\u82E6\u4E86\u4ED6\u3002" : "";
  intro && lines.push(intro), A.direct > 0 || rnd("talk") > 0.55 ? lines.push(say(a, lead[motive] + request2)) : lines.push(x + "\u6765\u627E\u4F60\uFF0C\u60F3" + q.first + "\u3002" + (isWork ? "\u8FD9\u6B21\u6B63\u597D\u8F6E\u5230\u4ED6\u503C\u65E5\u3002" : "\u4ED6\u4E89\u53D6\u7684\u662F" + q.asset + "\u3002") + (intro ? "" : reasons[motive]));
  let helper = C.side(a, "ally", [z]), h = N(helper), actors = [u], rights = isWork ? "\u514D\u4E00\u6B21\u503C\u65E5" : "\u6309\u81EA\u5DF1\u7684\u4E3B\u610F\u529E", neutral = test.line.replace("\u4E0B\u573A", "\u4E0B\u4E00\u573A");
  if (mode === "compete")
    lines.push(say(z, "\u6211\u4E5F\u62A5\u4E86\u540D\u3002\u6211\u60F3" + q.second + "\u3002"), subject + "\u63D0\u9192\u4F60\uFF0C" + q.asset + "\u53EA\u80FD\u7531\u4E00\u4E2A\u4EBA\u51B3\u5B9A\u3002"), option("duel", "\u7ED9" + x + "\u4E00\u6B21\u6311\u6218\u673A\u4F1A\uFF0C\u8FBE\u6807\u5F52\u4ED6\uFF0C\u5426\u5219\u5F52" + y, neutral + "\u505A\u4E0D\u5230\u5C31\u7531" + y + "\u63A5\u624B\u3002"), option("ballot", "\u8BA9" + subject + "\u7275\u5934\u6295\u7968\uFF0C\u8D5B\u540E\u63ED\u6653", subject + "\u6536\u8D70\u4E24\u4EFD\u65B9\u6848\u3002\u4E24\u4EBA\u90FD\u5F00\u59CB\u627E\u719F\u4EBA\u8BF4\u60C5\u3002"), option("joint", "\u53EA\u6536\u4E00\u4EFD\u8054\u5408\u65B9\u6848\uFF0C\u7531" + x + "\u51FA\u4E3B\u610F\u3001" + y + "\u51FA\u955C", x + "\u8D1F\u8D23\u5185\u5BB9\uFF0C" + y + "\u51B3\u5B9A\u63A5\u4E0D\u63A5\u3002\u4E24\u4EBA\u7EA6\u597D\u4E0B\u573A\u7ED9\u7B54\u590D\u3002"), q.public || ideas.pop();
  else if (mode === "expose") {
    let trace2 = C.take([["\u8BED\u97F3", "\u4E00\u6BB5\u8BD5\u5F55\u7684\u8BED\u97F3"], ["\u8349\u7A3F", "\u4E00\u5F20\u5199\u6EE1\u4FEE\u6539\u610F\u89C1\u7684\u8349\u7A3F"], ["\u89C6\u9891", "\u4E00\u6BB5\u6392\u7EC3\u89C6\u9891"], ["\u5C0F\u6837", "\u4E00\u4EFD\u6CA1\u516C\u5F00\u7684\u5C0F\u6837"], ["\u622A\u56FE", "\u4E00\u5F20\u4ED6\u79C1\u4E0B\u5F81\u6C42\u610F\u89C1\u7684\u622A\u56FE"]], "trail");
    remember2("trail", trace2[0]), lines.push(y + "\u628A" + trace2[1] + "\u53D1\u7ED9\u4E86" + subject + "\uFF0C\u539F\u672C\u53EA\u60F3" + (B.care > 0 ? "\u66FF\u4ED6\u4E89\u53D6\u673A\u4F1A\u3002" : "\u8BA9\u5BF9\u65B9\u4E5F\u7B11\u4E00\u56DE\u3002"), say(u, "\u6211\u8FD9\u513F\u5DF2\u7ECF\u6709\u4EBA\u95EE\u4E86\uFF0C\u80FD\u4E0D\u80FD\u63D0\u524D\u53D1\uFF1F"), say(a, "\u6211\u8FD8\u6CA1\u7B54\u5E94\u7ED9\u5916\u9762\u770B\u3002")), option("lock", "\u8BA9" + N(u) + "\u6536\u56DE\u6750\u6599\uFF0C\u7531\u672C\u4EBA\u51B3\u5B9A", "\u4F60\u8981\u6C42\u505C\u6B62\u8F6C\u53D1\u3002" + N(u) + "\u53BB\u9010\u4E2A\u8054\u7CFB\u6536\u5230\u6750\u6599\u7684\u4EBA\u3002"), option("consent", "\u8BA9" + y + "\u5F53\u9762\u9053\u6B49\uFF0C\u518D\u5411\u672C\u4EBA\u4E89\u53D6\u6388\u6743", y + "\u5E26\u7740\u539F\u4EF6\u53BB\u627E" + x + "\u3002\u662F\u5426\u516C\u5F00\uFF0C\u7531" + x + "\u70B9\u5934\u3002"), option("shield", "\u8BF7" + y + "\u81EA\u5DF1\u91CD\u505A\u4E00\u7248\uFF0C\u5F53\u4F17\u62C5\u8D23", "\u539F\u4EF6\u5C01\u5B58\u3002" + y + "\u4E0B\u573A\u8D5B\u540E\u8981\u5E26\u6765\u81EA\u5DF1\u505A\u7684\u7248\u672C\u3002");
  } else if (mode === "organize") {
    let burden = isWork ? "\u4ED6\u5C11\u503C\u4E00\u6B21\u65E5\uFF0C\u5C31\u8981\u6709\u4EBA\u66FF\u4ED6\u5E72\u3002" : "\u8FD9\u4E3B\u610F\u4E00\u65E6\u901A\u8FC7\uFF0C\u5176\u4ED6\u4EBA\u4E5F\u5F97\u8DDF\u7740\u914D\u5408\u3002";
    lines.push(say(z, burden + "\u51ED\u4EC0\u4E48\u4ED6\u4E00\u4E2A\u4EBA\u5B9A\uFF1F"), subject + "\u6536\u5230\u4E00\u4EFD\u53CD\u5BF9\u610F\u89C1\uFF0C\u843D\u6B3E\u5199\u7740\u201C\u5168\u4F53\u961F\u5458\u201D\u3002"), option("audit", "\u8BF7" + N(u) + "\u9010\u4E2A\u6838\u5B9E\uFF0C\u8FC7\u534A\u53CD\u5BF9\u5C31\u53D6\u6D88", N(u) + "\u5E26\u7740\u540D\u5355\u53BB\u627E\u4EBA\u3002\u8C01\u90FD\u4E0D\u8BB8\u66FF\u522B\u4EBA\u8868\u6001\u3002"), option("own", "\u7531" + x + "\u627E\u5FD7\u613F\u8005\uFF0C\u627E\u4E0D\u5230\u5C31\u4F5C\u5E9F", x + "\u62FF\u4E86\u4E00\u5F20\u7A7A\u767D\u62A5\u540D\u8868\u3002" + y + "\u575A\u6301\u7AD9\u5728\u65C1\u8FB9\u770B\u7740\u3002"), option("warrant", "\u6309\u4E0B\u4E00\u573A\u8868\u73B0\u51B3\u5B9A\u662F\u5426\u7834\u4F8B", neutral + "\u8FBE\u6807\u5C31\u7ED9\u4ED6\u4E00\u6B21\u7279\u4F8B\uFF0C\u6CA1\u8FBE\u6807\u5C31\u6309\u539F\u89C4\u77E9\u3002");
  } else mode === "ruse" ? (lines.push("\u7533\u8BF7\u8FD8\u5728\u4F60\u684C\u4E0A\uFF0C" + subject + "\u5374\u62FF\u6765\u4E00\u4EFD\u201C\u5DF2\u6279\u51C6\u201D\u7684\u901A\u77E5\u3002\u4E0A\u9762\u5199\u7740\uFF0C" + x + "\u51C6\u5907" + q.second + "\u3002", say(z, "\u90A3\u662F\u6211\u505A\u6765\u9017\u4ED6\u7684\uFF0C\u600E\u4E48\u8FD8\u771F\u6709\u4EBA\u53BB\u51C6\u5907\u4E86\uFF1F")), option("reverse", "\u8BF7" + y + "\u81EA\u5DF1\u5B8C\u6210\u4ED6\u7F16\u7684\u90A3\u4E00\u7248", "\u5047\u901A\u77E5\u64A4\u56DE\u4E86\u3002" + y + "\u5F97\u4EB2\u81EA\u5411" + N(u) + "\u89E3\u91CA\uFF0C\u8FD8\u5F97\u628A\u73A9\u7B11\u505A\u5B8C\u3002"), option("restore", "\u64A4\u56DE\u901A\u77E5\uFF0C\u66FF" + x + "\u6062\u590D\u539F\u7533\u8BF7", "\u4F60\u628A\u539F\u4EF6\u4EA4\u7ED9" + N(u) + "\u91CD\u65B0\u5BA1\u6838\uFF0C" + y + "\u8D1F\u8D23\u53BB\u53EB\u505C\u51C6\u5907\u5DE5\u4F5C\u3002"), option("vote", "\u516C\u5F00\u4E24\u4EFD\u5185\u5BB9\uFF0C\u8BF7" + subject + "\u7EC4\u7EC7\u6295\u7968\uFF0C\u8C01\u5199\u8C01\u505A", "\u4E24\u4EFD\u901A\u77E5\u90FD\u62B9\u53BB\u4E86\u540D\u5B57\u3002" + N(u) + "\u62FF\u8D70\u4E86\u539F\u4EF6\u3002")) : mode === "swap" ? (lines.push(say(z, "\u6211\u53EF\u4EE5" + (isWork ? "\u66FF\u4F60\u5E72" : "\u66FF\u4F60\u53BB\u8BF4\u60C5") + "\u3002\u6761\u4EF6\u662F\u4F60\u66FF\u6211" + p.do + "\u3002"), subject + "\u542C\u89C1\u4E86\uFF0C\u8FFD\u95EE\u8FD9\u7B14\u4EA4\u6613\u5230\u5E95\u7B97\u4E0D\u7B97\u6570\u3002"), option("accept", "\u51C6\u8BB8\u4EA4\u6362\uFF0C\u4E24\u8FB9\u90FD\u5F97\u5C65\u7EA6", y + "\u5148\u53BB\u529E\u81EA\u5DF1\u7684\u90A3\u4E00\u534A\u3002" + x + "\u7B54\u5E94\u4E8B\u60C5\u529E\u59A5\u540E\u5151\u73B0\u4EA4\u6362\u3002"), option("release", "\u4E0D\u505A\u4EA4\u6613\uFF0C\u7ED9" + x + "\u4E00\u6B21\u51ED\u6BD4\u8D5B\u4E89\u53D6\u7684\u673A\u4F1A", neutral + "\u8FBE\u6807\u5C31\u80FD" + rights + "\uFF0C\u4E0D\u7528\u66FF" + y + "\u529E\u4E8B\u3002"), helper && (actors.push(helper), lines.push(say(helper, "\u8C01\u8BF4\u975E\u5F97\u627E\u4ED6\uFF1F\u8981\u4E0D\u6211\u6765\u5E2E\u5FD9\u3002")), option("friend", "\u63A5\u53D7" + h + "\u7684\u5E2E\u5FD9\uFF0C\u8BB0\u4E2A\u4EBA\u60C5", h + "\u81EA\u613F\u63A5\u624B\u3002" + x + "\u6B20\u4ED6\u4E00\u4E2A\u4EBA\u60C5\uFF0C" + y + "\u9000\u51FA\u4EA4\u6613\u3002"))) : mode === "rescue" ? (lines.push(say(z, "\u6211\u53BB\u66FF\u4F60\u62C5\u4FDD\u3002\u8981\u662F\u4F60\u4E0B\u573A\u6CA1\u505A\u5230\uFF0C\u6211\u5C31" + p.do + "\u3002"), subject + "\u542C\u5F97\u5F88\u6E05\u695A\uFF0C\u8981\u6C42\u5148\u628A\u6761\u4EF6\u8BF4\u51C6\u3002" + neutral), option("back", "\u8BA9" + y + "\u62C5\u4FDD\uFF0C" + x + "\u7684\u7533\u8BF7\u5148\u901A\u8FC7", "\u65E0\u8BBA\u7ED3\u679C\u5982\u4F55\uFF0C" + x + "\u90FD\u80FD" + rights + "\u3002\u4E0B\u573A\u6CA1\u8FBE\u6807\uFF0C\u7531" + y + "\u5C65\u7EA6\u3002"), option("solo", "\u4E0D\u7528\u961F\u53CB\u62C5\u4FDD\uFF0C\u8FBE\u6807\u624D\u6279\u51C6", "\u4F60\u8BA9" + y + "\u9000\u51FA\u3002" + x + "\u5F97\u9760\u81EA\u5DF1\u4E89\u53D6\uFF0C\u8FBE\u4E0D\u5230\u6761\u4EF6\u5C31\u4E0D\u6279\u3002"), option("double", "\u4E24\u4EBA\u5171\u540C\u62C5\u4FDD\uFF0C\u5931\u8D25\u4E00\u8D77\u5C65\u7EA6", "\u4F60\u540C\u610F\u4E86\u7533\u8BF7\u3002\u8981\u662F\u6CA1\u8FBE\u6807\uFF0C\u4E24\u4EBA\u8C01\u4E5F\u522B\u60F3\u6E9C\u3002")) : (lines.push(say(z, neutral + "\u505A\u4E0D\u5230\u4F60\u5C31" + p.do + "\uFF0C\u6562\u4E0D\u6562\uFF1F"), subject + "\u505C\u4E0B\u6765\u7B49\u4F60\u8868\u6001\u3002"), option("match", "\u53CC\u5411\u6253\u8D4C\uFF0C\u8C01\u8F93\u8C01\u5151\u73B0", "\u8FBE\u6807\u5C31\u6279\u7533\u8BF7\uFF0C" + y + "\u5151\u73B0\u8D4C\u6CE8\u3002\u6CA1\u8FBE\u6807\u5219\u4E0D\u6279\uFF0C\u6362" + x + "\u5151\u73B0\u3002"), option("safe", "\u53EA\u8D4C\u7533\u8BF7\uFF0C\u8C01\u90FD\u4E0D\u7528\u53D7\u7F5A", "\u80FD\u4E0D\u80FD" + rights + "\uFF0C\u53EA\u770B\u80FD\u5426\u8FBE\u6807\u3002\u4F60\u628A\u8D4C\u6CE8\u5212\u6389\u4E86\u3002"), option("coach", "\u6211\u66FF" + x + "\u62C5\u98CE\u9669\uFF0C\u8F93\u4E86\u7531\u6211\u5151\u73B0", "\u8FBE\u6807\u5C31\u6279\uFF0C" + y + "\u5151\u73B0\u8D4C\u6CE8\u3002\u6CA1\u8FBE\u6807\u5219\u4E0D\u6279\uFF0C\u7531\u4F60\u66FF" + x + "\u5151\u73B0\u3002"));
  let main = ideas[0], alt = weight(ideas.slice(1), (v) => rnd("alt" + v.code) - (C.last("choice/" + v.code) < 2 ? 1.3 : 0)), picks = [main, alt];
  if (mode === "compete" || mode === "swap" || mode === "organize")
    for (let v of picks) ["duel", "release", "warrant"].includes(v.code) && (v.text += "\uFF08" + neutral.replace("\u3002", "") + "\uFF09");
  rnd("side") > 0.5 && picks.reverse();
  let title = { organize: "\u8C01\u7B7E\u4E86\u5168\u961F\u7684\u540D", expose: "\u8FD8\u6CA1\u516C\u5F00\u7684\u90A3\u4E00\u7248", ruse: "\u8C01\u66FF\u6559\u7EC3\u7B7E\u4E86\u5B57", rescue: "\u6709\u4EBA\u613F\u610F\u62C5\u4FDD", compete: "\u53EA\u80FD\u9009\u4E00\u4E2A", swap: "\u4EA4\u6362\u6761\u4EF6", stake: "\u6562\u4E0D\u6562\u62BC\u4E00\u628A" }[mode], key3 = [motive, q.kind, mode].join("/");
  return remember2("method", motive + mode), {
    lines,
    choices: picks,
    participants: actors,
    mode,
    helper,
    shape: key3,
    title: q.title + " \xB7 " + title
  };
}
function resolve(C, o, m) {
  let { F, D, P, rnd, rel: rel2, name: N, b } = C, { a, z, official: u, helper: h, claim: q, test, other: p, policy: rule, mode } = o, x = N(a), y = N(z), who2 = N(u), j = F.jobs[u] + who2, f = F.coach;
  if (!C.ids.includes(a) || !C.ids.includes(z)) {
    let active2 = (i) => F.squad[i]?.[0] === F.team;
    if (!active2(a) || !active2(z)) return { text: "\u4EBA\u5458\u53D8\u52A8\u540E\uFF0C" + j + "\u9000\u56DE\u4E86\u539F\u7533\u8BF7\u3002\u53CC\u65B9\u7684\u7EA6\u5B9A\u4F5C\u5E9F\uFF0C\u6CA1\u6709\u4EBA\u9700\u8981\u4EE3\u66FF\u79BB\u961F\u7684\u4EBA\u5C65\u7EA6\u3002", effects: [], path: ["departed"] };
  }
  let chances = [], effects2 = [], path = [mode, rule], lines = [], tell2 = (str) => lines.push(str), act = (id2, str) => lines.push(say(id2, str)), adjust = (i, k, d) => {
    i !== k && P(i) && P(k) && effects2.push([i, k, d]);
  }, attempt = (tag, score2) => {
    let r = rnd("follow/" + o.id + "/" + tag), p2 = bound(score2), ok = r < p2;
    return chances.push([tag, Math.round(100 * p2), ok]), path.push(tag + (ok ? "+" : "-")), ok;
  }, willing = (i, k, tag, offset = 0) => attempt(tag, 0.52 + 0.11 * rel2(i, k) + 0.07 * P(i).care + 0.045 * P(i).duty + offset), team2 = F.team, { pass, desc } = verdict(test, m, { ...o, team: team2, x, y });
  ["duel", "warrant", "release", "solo", "back", "double", "match", "safe", "coach"].includes(rule) && (path.push(pass ? "qualified" : "missed"), tell2(desc + (pass ? "\u6761\u4EF6\u8FBE\u6210\u3002" : "\u6CA1\u8FBE\u5230\u7EA6\u5B9A\u6761\u4EF6\u3002")));
  let award = (i, alt = !1) => {
    let action = alt ? q.second : q.first;
    path.push(alt ? "counterproposal" : "original"), q.kind === "chore" ? tell2(N(i) + "\u8FD9\u56DE\u514D\u4E86\u503C\u65E5\u3002" + q.detail) : tell2(N(i) + "\u62FF\u5230\u4E86\u51B3\u5B9A\u6743\uFF0C\u53EF\u4EE5" + action + "\u3002" + q.detail);
  }, owed = (debtor, creditor, what) => {
    D.log.push({ type: "favor", y: F.y, debtor, creditor, what }), path.push("favor");
  }, pay3 = (i, against, plural = !1) => {
    let n = i === f ? "\u4F60" : N(i);
    if (i !== f && !plural && against !== f && P(i).firm > 0 && attempt("bargain", 0.2 + 0.09 * P(i).firm + 0.06 * rel2(i, against))) {
      if (willing(against, i, "letOff", -0.12)) {
        tell2(n + "\u8DD1\u53BB\u6C42\u60C5\uFF0C" + N(against) + "\u628A\u201C" + p.do + "\u201D\u6539\u6210\u4E86\u6B20\u81EA\u5DF1\u4E00\u4E2A\u4EBA\u60C5\u3002"), owed(i, against, p.do), adjust(i, against, 1);
        return;
      }
      act(against, "\u4E0A\u56DE\u8BF4\u597D\u4E86\u7684\u3002\u522B\u60F3\u4E34\u65F6\u6539\u3002");
    }
    tell2(n + (plural ? "\u548C" + y : "") + "\u6309\u7EA6" + p.do + "\u3002" + p.detail), path.push("paid"), i !== f && against !== f && !plural && (D.log.push({ type: "rival", y: F.y, loser: i, winner: against, penalty: p.do }), P(i).firm > 0 && rel2(i, against) < 1 && adjust(i, against, -1));
  }, vote = () => {
    let voters = F.jobs[u] === "\u7403\u8FF7\u4F1A\u4EE3\u8868" ? [u, ...C.ids.filter((i) => i !== a && i !== z)] : [u, ...C.staff.filter((i) => i !== u).slice(0, 2)], votes = voters.filter((i) => rnd("voter/" + i) < bound(0.5 + (rel2(i, a) - rel2(i, z)) * 0.105 + P(i).direct * 0.05 + (P(a).aim - P(z).aim) * 0.035)), answer2 = votes.length * 2 === voters.length ? votes.includes(u) : votes.length * 2 > voters.length;
    return path.push("poll" + (answer2 ? "A" : "B")), tell2(j + "\u516C\u5E03\u7968\u6570\u3002" + votes.length + "\u7968\u7ED9" + x + "\uFF0C" + (voters.length - votes.length) + "\u7968\u7ED9" + y + "\u3002" + (votes.length * 2 === voters.length ? "\u540C\u7968\uFF0C\u7531" + who2 + "\u6295\u7684\u90A3\u4E00\u7968\u51B3\u5B9A\u3002" : "")), answer2;
  };
  if (rule === "ballot" || rule === "vote" || rule === "duel") {
    let first2 = rule === "duel" ? pass : vote(), i = first2 ? a : z, k = first2 ? z : a;
    mode === "ruse" && !first2 && act(z, "\u6211\u5C31\u662F\u968F\u624B\u5199\u7684\uFF0C\u600E\u4E48\u8FD8\u5F97\u6211\u81EA\u5DF1\u4E0A\uFF1F"), award(i, !first2), P(k).firm > 0 && rel2(k, i) < 1 ? (adjust(k, i, -1), path.push("resent")) : P(k).care > 0 && (adjust(k, i, 1), path.push("support"));
  } else if (rule === "joint")
    willing(z, a, "join", -0.04) ? (tell2(y + "\u7B54\u5E94\u66FF" + x + "\u51FA\u955C\uFF0C\u4E24\u4EBA\u5408\u4F5C\u7684\u5185\u5BB9\u662F" + q.first + "\u3002" + q.detail), adjust(a, z, 1)) : (act(z, "\u8BF4\u597D\u4E24\u4E2A\u4EBA\u505A\uFF0C\u600E\u4E48\u4E3B\u610F\u5168\u662F\u4ED6\u7684\uFF1F"), tell2("\u4E24\u4EBA\u6CA1\u4EA4\u51FA\u8054\u5408\u65B9\u6848\uFF0C" + who2 + "\u6536\u56DE\u4E86\u8FD9\u6B21\u673A\u4F1A\u3002"), adjust(z, f, -1));
  else if (rule === "lock" || rule === "consent" || rule === "shield")
    rule === "shield" ? willing(z, f, "replace") ? (tell2(y + "\u5E26\u7740\u81EA\u5DF1\u505A\u7684\u7248\u672C\u56DE\u6765\uFF0C\u5185\u5BB9\u53D8\u6210\u4E86\u7531\u4ED6\u6765" + q.second + "\u3002" + x + "\u7684\u539F\u4EF6\u88AB\u9000\u4E86\u56DE\u6765\u3002"), adjust(a, z, 1)) : (tell2(y + "\u62D2\u7EDD\u51FA\u9762\u3002" + who2 + "\u64A4\u4E0B\u4E86\u6574\u9879\u5B89\u6392\uFF0C\u539F\u4EF6\u4E5F\u9000\u56DE\u4E86\u3002"), adjust(z, f, -1), adjust(a, z, -1)) : rule === "consent" && willing(z, a, "apologize") ? (act(z, "\u6CA1\u95EE\u8FC7\u4F60\u5C31\u628A\u4E1C\u897F\u7ED9\u4EBA\u770B\u4E86\uFF0C\u662F\u6211\u4E0D\u5BF9\u3002"), adjust(a, z, 1), attempt("authorize", 0.5 + P(a).direct * 0.12 + rel2(a, z) * 0.12) ? (tell2(x + "\u575A\u6301\u81EA\u5DF1\u6309\u53D1\u9001\u952E\u3002" + q.detail), adjust(a, f, 1)) : act(a, "\u9053\u6B49\u6211\u63A5\u53D7\u3002\u516C\u5F00\u5C31\u514D\u4E86\u3002")) : (rule === "consent" && (tell2(y + "\u6CA1\u80AF\u4F4E\u5934\u3002" + who2 + "\u5F00\u59CB\u8FFD\u67E5\u6750\u6599\u7684\u53BB\u5411\u3002"), adjust(a, z, -1)), attempt("retrieve", 0.71 + 0.09 * P(u).duty + 0.06 * rel2(u, f)) ? (tell2(who2 + "\u62FF\u5230\u4E86\u6BCF\u4E00\u4F4D\u6536\u4EF6\u4EBA\u7684\u5220\u9664\u786E\u8BA4\u3002" + x + "\u4EB2\u624B\u6536\u597D\u539F\u4EF6\u3002"), adjust(a, f, 1)) : (tell2("\u5916\u9762\u5DF2\u7ECF\u6709\u4EBA\u770B\u8FC7\u4E86\u3002" + who2 + "\u64A4\u56DE\u4E86\u80FD\u627E\u5230\u7684\u526F\u672C\uFF0C\u6CA1\u80FD\u62E6\u4F4F\u6700\u540E\u4E00\u6B21\u8F6C\u53D1\u3002"), P(a).firm > 0 ? (act(a, "\u4F60\u4EEC\u4E0B\u6B21\u8981\u662F\u8FD8\u60F3\u62CD\u6211\uFF0C\u5148\u8BA9\u4ED6\u628A\u624B\u673A\u653E\u4E0B\u3002"), adjust(a, z, -1)) : (act(a, "\u65E2\u7136\u5927\u5BB6\u90FD\u77E5\u9053\u4E86\uFF0C\u81F3\u5C11\u522B\u544A\u8BC9\u6211\u64AD\u653E\u91CF\u3002"), adjust(a, u, -1))));
  else if (rule === "audit" || rule === "own") {
    let pool2 = C.ids.filter((i) => i !== a && i !== z), supporters = pool2.filter((i) => rnd("petition/" + i) < bound(0.43 + 0.1 * rel2(i, a) - 0.075 * rel2(i, z) + 0.055 * P(i).care)), ok = rule === "audit" ? supporters.length >= pool2.length / 2 : supporters.length > 0;
    if (path.push(ok ? "support" : "oppose"), rule === "audit")
      tell2("\u9664\u53BB\u5F53\u4E8B\u4EBA\uFF0C" + pool2.length + "\u4EBA\u91CC\u6709" + (pool2.length - supporters.length) + "\u4EBA\u53CD\u5BF9\u3002" + (supporters.length ? "\u201C\u5168\u4F53\u961F\u5458\u201D\u7684\u843D\u6B3E\u88AB\u5F53\u573A\u5212\u6389\u4E86\u3002" : "\u8FD9\u56DE\u8FD8\u771F\u662F\u5168\u7968\u3002")), supporters.length && adjust(z, u, -1);
    else if (ok) {
      let first2 = weight(supporters, (i) => P(i).care + rel2(i, a) + rnd("ally" + i));
      tell2(N(first2) + "\u7B2C\u4E00\u4E2A\u7B7E\u4E86\u540D\u3002" + y + "\u68C0\u67E5\u4E86\u4E24\u6B21\uFF0C\u786E\u8BA4\u6CA1\u4EBA\u4EE3\u7B7E\u3002"), adjust(a, first2, 1), owed(a, first2, q.asset);
    } else tell2("\u62A5\u540D\u8868\u5728\u66F4\u8863\u5BA4\u8F6C\u4E86\u4E00\u5708\uFF0C\u8FD8\u662F\u7A7A\u767D\u3002");
    ok ? award(a) : (tell2("\u7167\u65E7\u6267\u884C\u3002" + x + "\u628A\u7533\u8BF7\u63C9\u6210\u4E00\u56E2\u3002"), adjust(a, z, -1));
  } else if (rule === "reverse")
    willing(z, f, "ownPrank", 0.13) ? (tell2(y + "\u4EB2\u81EA\u53BB" + q.second + "\u3002" + q.detail), adjust(a, f, 1)) : (tell2(y + "\u53EA\u80AF\u5F53\u4F17\u66F4\u6B63\u901A\u77E5\uFF0C\u4E0D\u80AF\u7167\u505A\u3002" + who2 + "\u628A\u4E24\u4EFD\u901A\u77E5\u90FD\u64A4\u4E86\u3002"), adjust(z, f, -1));
  else if (rule === "restore")
    willing(u, a, "approve", 0.1) ? (award(a), adjust(a, f, 1)) : (tell2(j + "\u8BF4\uFF0C\u51C6\u5907\u5DE5\u4F5C\u5DF2\u7ECF\u53D6\u6D88\uFF0C\u73B0\u5728\u91CD\u529E\u4E5F\u6765\u4E0D\u53CA\u3002"), adjust(a, z, -1));
  else if (rule === "accept" || rule === "friend") {
    let k = rule === "friend" ? h : z;
    !C.ids.includes(k) || !willing(k, a, "assist", 0.16) ? (tell2(N(k) + "\u6CA1\u80FD\u529E\u6210\u3002" + x + "\u7684\u8981\u6C42\u88AB\u9000\u56DE\uFF0C\u4EA4\u6362\u4E5F\u968F\u4E4B\u53D6\u6D88\u3002"), adjust(k, a, -1)) : (award(a), k === h ? (owed(a, h, q.asset), adjust(a, k, 1), act(h, "\u4E0B\u6B21\u6211\u5F00\u53E3\uFF0C\u4F60\u53EF\u4E0D\u80FD\u88C5\u6CA1\u542C\u89C1\u3002")) : pay3(a, z));
  } else rule === "back" || rule === "double" ? (award(a), pass ? (act(z, rule === "double" ? "\u4EE5\u540E\u54B1\u4FE9\u518D\u4E00\u8D77\u62C5\u4FDD\uFF0C\u8BB0\u5F97\u8BA9\u6211\u5148\u770B\u4E00\u773C\u8D4C\u6CE8\u3002" : "\u6211\u8FD9\u56DE\u662F\u4E00\u4E2A\u4EBA\u66FF\u4F60\u625B\u7684\u3002\u8BB0\u4F4F\u554A\u3002"), adjust(a, z, 1)) : rule === "back" ? (pay3(z, a), owed(a, z, p.do), adjust(a, z, 1)) : (pay3(a, z, !0), adjust(a, z, 1))) : (pass ? (award(a), adjust(a, f, 1)) : tell2(x + "\u7684\u7533\u8BF7\u4F5C\u5E9F\u3002"), rule === "coach" && pass && willing(a, f, "thanks", 0.05) && act(a, "\u6559\u7EC3\uFF0C\u521A\u624D\u6211\u53EF\u6BD4\u4F60\u66F4\u6015\u4F60\u8F93\u3002"), rule === "match" || rule === "coach" ? pay3(pass ? z : rule === "coach" ? f : a, pass ? a : z) : !pass && P(a).firm > 0 && rel2(a, f) < 0 && adjust(a, f, -1));
  return { lines, text: lines.map((v) => typeof v == "string" ? v : N(v.id) + "\uFF1A\u201C" + v.text + "\u201D").join(" "), effects: effects2, path, chances };
}
var things = [
  ["\u90A3\u53CC\u9540\u91D1\u7684\u65E7\u978B", "\u4E00\u53CC\u55B7\u4E86\u91D1\u6F06\u7684\u65E7\u7403\u978B", "\u91D1\u6F06\u8FD8\u6CA1\u5E72", "\u91D1\u8272\u811A\u5370\u4E00\u76F4\u901A\u5230\u98DF\u5802"],
  ["\u624B\u529E\u957F\u5F97\u50CF\u8C01", "\u4E00\u4E2A\u7167\u7740\u81EA\u5DF1\u505A\u7684\u7B49\u8EAB\u7ACB\u724C", "\u5E95\u5EA7\u4E0A\u8FD8\u5370\u7740\u65E7\u8EAB\u9AD8", "\u4EBA\u8138\u6253\u5361\u673A\u7ADF\u66FF\u7ACB\u724C\u6253\u4E86\u4E00\u6B21\u5361"],
  ["\u4E0D\u8981\u78B0\u90A3\u4E2A\u7BB1\u5B50", "\u4E00\u7BB1\u81EA\u5236\u7684\u8FA3\u6912\u9171", "\u74F6\u8EAB\u5370\u7740\u672C\u4EBA\u7684\u5927\u5934\u7167", "\u961F\u533B\u5C1D\u4E86\u4E00\u6EF4\u5C31\u5F00\u59CB\u627E\u725B\u5976"],
  ["\u7B7E\u540D\u53EA\u503C\u4E09\u5757\u94B1", "\u4E00\u645E\u81EA\u5DF1\u7684\u7B7E\u540D\u7167", "\u4E0A\u9762\u6709\u4E24\u5F20\u628A\u540D\u5B57\u7B7E\u9519\u4E86", "\u961F\u53CB\u5F00\u4EF7\u4E09\u5757\uFF0C\u8FD8\u95EE\u5305\u4E0D\u5305\u90AE"],
  ["\u5927\u53F7\u5409\u7965\u7269", "\u4E00\u4EF6\u81EA\u5DF1\u7F1D\u7684\u5409\u7965\u7269\u670D", "\u5C3E\u5DF4\u4E0A\u8FD8\u6302\u7740\u4EF7\u7B7E", "\u539F\u6765\u7684\u5409\u7965\u7269\u53D1\u6765\u4E00\u5C01\u63AA\u8F9E\u4E25\u5389\u7684\u4FE1"],
  ["\u6536\u97F3\u673A\u7684\u79D8\u5BC6", "\u4E00\u53F0\u53EA\u80FD\u6536\u5230\u4F53\u80B2\u53F0\u7684\u8001\u6536\u97F3\u673A", "\u65CB\u94AE\u5361\u5728\u4E86\u6700\u5927\u97F3\u91CF", "\u9694\u58C1\u5C0F\u533A\u4E5F\u542C\u6E05\u4E86\u8D5B\u540E\u70B9\u8BC4"],
  ["\u4F1A\u8BF4\u8BDD\u7684\u62B1\u6795", "\u4E00\u53EA\u6309\u4E00\u4E0B\u5C31\u4F1A\u558A\u8D8A\u4F4D\u7684\u62B1\u6795", "\u5F00\u5173\u574F\u4E86", "\u5B89\u4FDD\u4EBA\u5458\u5DF2\u7ECF\u628A\u5B83\u79FB\u5230\u4E86\u9694\u97F3\u5BA4"],
  ["\u501F\u6765\u7684\u8DD1\u8F66", "\u4E00\u8F86\u9650\u91CF\u7248\u9065\u63A7\u8DD1\u8F66", "\u9065\u63A7\u5668\u53EA\u6709\u4E00\u4E2A\u6309\u952E", "\u8BD5\u8F66\u7684\u4EBA\u4E00\u8DEF\u5C0F\u8DD1\u7740\u8FFD\u5230\u4E86\u95E8\u536B\u5BA4"],
  ["\u79C1\u4EBA\u73CD\u85CF", "\u4E00\u7BB1\u6CA1\u62C6\u5C01\u7684\u7EDD\u7248\u7403\u661F\u5361", "\u5C01\u6761\u4E0A\u5199\u7740\u201C\u4E0D\u8BB8\u62BD\u201D", "\u5F00\u4EF7\u6700\u9AD8\u7684\u662F\u4FF1\u4E50\u90E8\u7684\u4F1A\u8BA1"],
  ["\u53E6\u4E00\u5EA7\u5956\u676F", "\u4E00\u5EA7\u81EA\u5DF1\u8BA2\u505A\u7684\u91D1\u9774\u5956\u676F", "\u5E95\u5EA7\u4E0A\u6CA1\u523B\u5E74\u4EFD", "\u771F\u62FF\u8FC7\u5956\u7684\u51E0\u4E2A\u4EBA\u8F6E\u6D41\u8FC7\u6765\u6382\u4E86\u4E00\u4E0B"],
  ["\u7403\u8863\u4E0A\u7684\u4E8C\u7EF4\u7801", "\u4E00\u4EF6\u5370\u7740\u4E8C\u7EF4\u7801\u7684\u7403\u8863", "\u626B\u51FA\u6765\u662F\u81EA\u5BB6\u9762\u9986\u7684\u70B9\u5355\u9875", "\u534A\u5C0F\u65F6\u5185\u591A\u4E86\u4E8C\u5341\u4EFD\u5916\u5356\u8BA2\u5355"],
  ["\u5907\u7528\u7684\u90A3\u9897\u5934", "\u4E00\u4E2A\u6309\u81EA\u5DF1\u8111\u888B\u5927\u5C0F\u505A\u7684\u9762\u5177", "\u7709\u6BDB\u4E00\u9AD8\u4E00\u4F4E", "\u4FDD\u5B89\u8BF4\u8FD9\u4E2A\u7248\u672C\u770B\u7740\u53CD\u5012\u66F4\u7CBE\u795E"],
  ["\u8C01\u8BA2\u7684\u86CB\u7CD5", "\u4E00\u4E2A\u7403\u573A\u5F62\u72B6\u7684\u7FFB\u7CD6\u86CB\u7CD5", "\u4E24\u6247\u7403\u95E8\u90FD\u662F\u997C\u5E72\u505A\u7684", "\u53A8\u5E08\u575A\u6301\u4E24\u8FB9\u7684\u7403\u95E8\u4E00\u6837\u5BBD"],
  ["\u5BA2\u573A\u795E\u5668", "\u4E00\u628A\u5E26\u6269\u97F3\u5668\u7684\u6298\u53E0\u6905", "\u6276\u624B\u4E0A\u88C5\u4E86\u4E09\u4E2A\u676F\u67B6", "\u961F\u957F\u95EE\u80FD\u4E0D\u80FD\u628A\u66FF\u8865\u5E2D\u4E5F\u6539\u6210\u8FD9\u6837"],
  ["\u6218\u672F\u677F\u7684\u80CC\u9762", "\u4E00\u5757\u4F1A\u4EAE\u706F\u7684\u78C1\u529B\u6218\u672F\u677F", "\u80CC\u540E\u8D34\u7740\u4E00\u5F20\u6E38\u620F\u5385\u7684\u79EF\u5206\u5151\u6362\u5355", "\u52A9\u6559\u6B63\u5728\u6253\u542C\u8FD8\u5DEE\u591A\u5C11\u5206\u80FD\u518D\u6362\u4E00\u4E2A"],
  ["\u684C\u4E0A\u5FB7\u6BD4", "\u4E00\u53F0\u684C\u4E0A\u8DB3\u7403\u673A", "\u4E24\u8FB9\u5168\u662F\u540C\u4E00\u4E2A\u4EBA\u7684\u8138", "\u770B\u70ED\u95F9\u7684\u4EBA\u60F3\u4E86\u534A\u5929\u624D\u51B3\u5B9A\u652F\u6301\u54EA\u4E00\u8FB9"],
  ["\u9650\u91CF\u7248\u9999\u6C34", "\u4E00\u74F6\u81EA\u5DF1\u8C03\u7684\u8349\u76AE\u5473\u9999\u6C34", "\u74F6\u76D6\u62E7\u4E0D\u7D27", "\u56ED\u4E01\u95EE\u4ECA\u5929\u662F\u4E0D\u662F\u6709\u4EBA\u5077\u5077\u5272\u8FC7\u8349"],
  ["\u7389\u7C73\u5927\u70AE", "\u4E00\u53F0\u8FF7\u4F60\u7206\u7C73\u82B1\u673A", "\u5916\u58F3\u9177\u4F3C\u4E00\u95E8\u793C\u70AE", "\u54CD\u7B2C\u4E00\u58F0\u7684\u65F6\u5019\u4FDD\u5B89\u5148\u8DB4\u4E0B\u4E86"],
  ["\u6709\u4EBA\u5728\u5F55\u97F3", "\u4E00\u4E2A\u4F1A\u6A21\u4EFF\u4EBA\u58F0\u7684\u73A9\u5177\u9E66\u9E49", "\u53EA\u5B66\u4F1A\u4E86\u4E00\u53E5\u201C\u518D\u6765\u4E00\u904D\u201D", "\u52A9\u6559\u95EE\u80FD\u4E0D\u80FD\u628A\u5B83\u5E26\u8FDB\u8BAD\u7EC3\u573A"],
  ["\u5927\u5DF4\u4E13\u5EA7", "\u4E00\u628A\u5370\u7740\u81EA\u5DF1\u80CC\u53F7\u7684\u6309\u6469\u6905", "\u9707\u52A8\u6863\u5173\u4E0D\u6389", "\u5750\u4E0A\u53BB\u91C7\u8BBF\u7684\u8BB0\u8005\u4E00\u53E5\u6574\u8BDD\u4E5F\u6CA1\u8BF4\u51FA\u6765"],
  ["\u5E78\u8FD0\u624B\u5957", "\u4E00\u526F\u5927\u5F97\u80FD\u88C5\u8FDB\u8DB3\u7403\u7684\u624B\u5957", "\u7F1D\u4E86\u516D\u6839\u624B\u6307", "\u5B88\u95E8\u5458\u6559\u7EC3\u8981\u6C42\u5148\u91CF\u4E00\u91CF\u7403\u95E8"],
  ["\u7403\u961F\u76F2\u76D2", "\u4E00\u5957\u5168\u961F\u7684\u76F2\u76D2", "\u6559\u7EC3\u88AB\u505A\u6210\u4E86\u9690\u85CF\u6B3E", "\u5DF2\u7ECF\u6709\u4EBA\u95EE\u80FD\u4E0D\u80FD\u53EA\u4E70\u76D2\u5B50"],
  ["\u9ED1\u80F6\u5531\u7247", "\u4E00\u5F20\u81EA\u5DF1\u704C\u5F55\u7684\u7403\u8FF7\u6B4C\u66F2\u5531\u7247", "\u5C01\u9762\u4E0A\u5199\u7740\u5168\u7403\u9650\u91CF\u4E00\u5F20", "\u97F3\u54CD\u5E08\u8BF4\u4E00\u5F20\u4E5F\u6709\u70B9\u591A"],
  ["\u4E94\u7C73\u957F\u7684\u56F4\u5DFE", "\u4E00\u6761\u4E94\u7C73\u957F\u7684\u7403\u961F\u56F4\u5DFE", "\u4E24\u7AEF\u5370\u7684\u662F\u4E0D\u540C\u8D5B\u5B63\u7684\u961F\u5FBD", "\u961F\u52A1\u6298\u5230\u7B2C\u4E94\u6B21\u8FD8\u5728\u627E\u53E6\u4E00\u5934"]
], excursions = [
  ["\u5A5A\u5BB4", "\u7ED9\u670B\u53CB\u7684\u5A5A\u793C\u5F53\u4F34\u90CE", "\u65B0\u90CE\u8BF4\u81EA\u5DF1\u5DF2\u7ECF\u627E\u4E86\u4E24\u540D\u66FF\u8865\u4F34\u90CE", "\u5408\u5F71\u65F6\u8FD8\u5F97\u6309\u8EAB\u9AD8\u7AD9\u4F4D"],
  ["\u751F\u65E5\u6D3E\u5BF9", "\u53BB\u7403\u8FF7\u4F1A\u7684\u751F\u65E5\u5BB4\u5531\u538B\u8F74", "\u5BFF\u661F\u575A\u6301\u628A\u5F00\u573A\u65F6\u95F4\u5199\u6210\u5F00\u7403\u65F6\u95F4", "\u4E3B\u6301\u4EBA\u624B\u91CC\u6709\u4E00\u5F20\u9EC4\u724C"],
  ["\u5E97\u94FA\u5F00\u5F20", "\u53BB\u8868\u54E5\u7684\u65B0\u5E97\u526A\u5F69", "\u5E97\u4E3B\u5DF2\u7ECF\u628A\u526A\u5200\u6362\u6210\u4E86\u91D1\u8272\u7684", "\u95E8\u53E3\u8FD8\u8D34\u7740\u4ED6\u7684\u6BD4\u8D5B\u7167"],
  ["\u7535\u7ADE\u51B3\u8D5B", "\u53C2\u52A0\u8857\u574A\u529E\u7684\u8DB3\u7403\u6E38\u620F\u51B3\u8D5B", "\u5BF9\u624B\u662F\u4E2A\u53EA\u4F1A\u7528\u4E00\u5957\u9635\u578B\u7684\u7406\u53D1\u5E08", "\u8D62\u7684\u4EBA\u80FD\u514D\u8D39\u7406\u53D1\u4E00\u5E74"],
  ["\u53A8\u623F\u6551\u706B", "\u66FF\u4EB2\u621A\u53BB\u591C\u5E02\u5356\u4E00\u665A\u7092\u996D", "\u644A\u4F4D\u62DB\u724C\u5DF2\u7ECF\u6539\u6210\u4E86\u201C\u8D8A\u7092\u8D8A\u6709\u201D", "\u5BA2\u4EBA\u53EF\u4EE5\u51ED\u7403\u7968\u52A0\u86CB"],
  ["\u62A2\u4EBA\u5927\u6218", "\u53BB\u53C2\u52A0\u672C\u5730\u6454\u8DE4\u8282\u7684\u5F00\u5E55\u8868\u6F14", "\u4E3B\u6301\u4EBA\u4EE5\u4E3A\u6765\u7684\u662F\u4E2A\u91CD\u91CF\u7EA7\u9009\u624B", "\u6D77\u62A5\u753B\u5F97\u50CF\u8981\u53C2\u52A0\u51B3\u8D5B"],
  ["\u540C\u5B66\u805A\u4F1A", "\u53BB\u53C2\u52A0\u540C\u5B66\u805A\u4F1A", "\u4EE5\u524D\u7684\u4F53\u80B2\u8001\u5E08\u4E5F\u53BB", "\u73ED\u957F\u51C6\u5907\u4E86\u4E00\u5F20\u5F53\u5E74\u7684\u66FF\u8865\u540D\u5355"],
  ["\u793E\u533A\u8BC4\u59D4", "\u7ED9\u793E\u533A\u5BA0\u7269\u8FD0\u52A8\u4F1A\u5F53\u88C1\u5224", "\u90BB\u5C45\u5DF2\u7ECF\u4E3A\u4E86\u81EA\u5BB6\u7684\u72D7\u6765\u6253\u542C\u89C4\u5219", "\u6700\u96BE\u5224\u7684\u662F\u72D7\u5148\u5230\u8FD8\u662F\u4E3B\u4EBA\u5148\u5230"],
  ["\u5F55\u8282\u76EE", "\u53C2\u52A0\u4E00\u6863\u8499\u9762\u5531\u6B4C\u8282\u76EE", "\u5BFC\u6F14\u62C5\u5FC3\u7403\u8FF7\u542C\u53E3\u97F3\u5C31\u80FD\u8BA4\u51FA\u4EBA\u6765", "\u8282\u76EE\u7EC4\u8FDE\u5B57\u5E55\u90FD\u8981\u53D8\u58F0"],
  ["\u5192\u540D\u4E0A\u8BFE", "\u56DE\u5B66\u6821\u7ED9\u5B69\u5B50\u4EEC\u4E0A\u4F53\u80B2\u8BFE", "\u8001\u5E08\u8981\u6C42\u8FD9\u6B21\u522B\u518D\u548C\u5B69\u5B50\u4EEC\u8BA1\u8F83\u6BD4\u5206", "\u6821\u5DE5\u7279\u610F\u6362\u4E86\u5C0F\u4E00\u53F7\u7684\u7403\u95E8"],
  ["\u76F4\u64AD\u62CD\u5356", "\u5E2E\u7403\u8FF7\u4F1A\u4E3B\u6301\u4E00\u573A\u6148\u5584\u62CD\u5356", "\u5E95\u4EF7\u6700\u4F4E\u7684\u4E00\u4EF6\u662F\u6559\u7EC3\u7B7E\u540D\u7684\u56F4\u5DFE", "\u62CD\u5356\u5E08\u95EE\u80FD\u4E0D\u80FD\u628A\u5E95\u4EF7\u4FDD\u5BC6"],
  ["\u620F\u4EFD\u5F88\u91CD", "\u53BB\u672C\u5730\u5267\u7EC4\u5BA2\u4E32\u5B88\u95E8\u5458", "\u8981\u6C42\u662F\u9762\u5BF9\u70B9\u7403\u7EB9\u4E1D\u4E0D\u52A8", "\u5BFC\u6F14\u628A\u8FD9\u4E00\u5E55\u53EB\u4F5C\u5185\u5FC3\u620F"],
  ["\u8131\u53E3\u79C0", "\u53BB\u8BB2\u4E00\u573A\u5F00\u653E\u9EA6", "\u8282\u76EE\u5355\u628A\u4E3B\u6559\u7EC3\u5199\u6210\u4E86\u521B\u4F5C\u7D20\u6750", "\u7B2C\u4E00\u6392\u5DF2\u7ECF\u88AB\u7403\u961F\u5DE5\u4F5C\u4EBA\u5458\u5305\u4E86"],
  ["\u5BB6\u957F\u65E5", "\u66FF\u4EB2\u621A\u53BB\u53C2\u52A0\u4EB2\u5B50\u8FD0\u52A8\u4F1A", "\u5B66\u6821\u6B63\u5728\u7814\u7A76\u804C\u4E1A\u7403\u5458\u8981\u4E0D\u8981\u8BA9\u4E09\u79D2", "\u62D4\u6CB3\u90A3\u7EC4\u62A2\u5148\u62A5\u4E86\u4ED6\u7684\u540D\u5B57"]
];
function incident(C, m, kind) {
  let { D, ids, F, name: N, rnd, side, rel: rel2, P, take: take2, remember: remember2, castScore } = C, a = weight(ids, (i) => castScore(i, "prop") + P(i).direct * 0.26 - (D.series.some((e) => e.a === i) ? 10 : 0)), z = side(a, rnd("partner") < 0.45 ? "ally" : "joker");
  if (!z) return;
  let x = N(a), y = N(z), A = P(a), B = P(z), bond3 = rel2(a, z), h = side(z, "ally", [a]), w = N(h), u = weight(C.staff, (i) => rnd("staff" + i) + P(i).aim * 0.17 + P(i).direct * 0.12 - (D.series.at(-1)?.official === i ? 1 : 0)), j = F.jobs[u] + N(u), lines = [], choices = [], mode, recall, title, item, goal, offer = (...v) => choices.push(move(...v));
  if (kind === "visit") {
    let [event, task, note2, extra] = take2(excursions, "errand", (v) => v[0], 12);
    title = event, remember2("errand", title), item = { event, task, note: note2, extra };
    let [session] = take2([["\u65B0\u7403\u8863\u5E7F\u544A\u7684\u7B2C\u4E00\u6B21\u5408\u7167"], ["\u8D5E\u52A9\u5546\u7684\u7403\u661F\u5361\u62CD\u6444"], ["\u7403\u961F\u5168\u5BB6\u798F\u8865\u62CD"], ["\u5BA2\u573A\u5BA3\u4F20\u6D77\u62A5\u7684\u62CD\u6444"], ["\u516C\u76CA\u65E5\u5386\u7684\u5C01\u9762\u62CD\u6444"], ["\u7403\u961F\u65B0\u5927\u5DF4\u7684\u63ED\u5E55\u5408\u5F71"], ["\u8D5E\u52A9\u5546\u5E74\u4F1A\u7684\u5168\u961F\u5408\u5F71"], ["\u65B0\u6B3E\u7403\u978B\u5E7F\u544A\u7684\u96C6\u4F53\u62CD\u6444"]], "shoot", (v) => v[0], 8);
    remember2("shoot", session), recall = x + "\u65E9\u5C31\u7B54\u5E94" + task + "\uFF0C\u504F\u504F\u8DDF" + session + "\u649E\u4E86\u65F6\u95F4\u3002", goal = A.duty > 0 ? "compromise" : A.direct > 0 ? "leave" : "escape", mode = weight(["double", "cover", "invite", "argue"], (g) => rnd("v" + g) * 2 + (g === "cover" ? B.care * 0.4 + bond3 * 0.25 : g === "argue" ? B.firm * 0.32 - bond3 * 0.3 : g === "double" ? B.direct * 0.4 : P(u).aim * 0.4) - (C.last("mode/" + g) < 2 ? 2 : 0)), lines.push(note2 + "\u3002" + extra + "\u3002"), lines.push(say(a, goal === "leave" ? "\u4EBA\u5BB6\u7B49\u7740\u6211\u5462\u3002\u80FD\u4E0D\u80FD\u8BA9\u6211\u5148\u8D70\uFF1F" : goal === "escape" ? "\u7167\u7247\u91CC\u5C11\u4E00\u4E2A\u4EBA\uFF0C\u6709\u4EBA\u770B\u5F97\u51FA\u6765\u5417\uFF1F" : "\u4E24\u8FB9\u90FD\u7B54\u5E94\u4E86\uFF0C\u6211\u4E0D\u60F3\u653E\u8C01\u9E3D\u5B50\u3002")), mode === "double" ? (lines.push(say(z, "\u6211\u5F00\u8F66\u9001\u4F60\uFF0C\u62CD\u5B8C\u5C31\u8D70\u3002\u524D\u63D0\u662F\u6444\u5F71\u5E08\u522B\u8BA9\u54B1\u4EEC\u518D\u6765\u4E8C\u5341\u904D\u3002")), offer("dash", "\u62CD\u5B8C\u7B2C\u4E00\u5F20\u5C31\u8BA9\u4E24\u4EBA\u8D70", j + "\u628A\u4E24\u4EBA\u6392\u5728\u7B2C\u4E00\u7EC4\uFF0C\u8F66\u5728\u95E8\u5916\u7B49\u3002")) : mode === "invite" ? (lines.push(j + "\u63D0\u8BAE\uFF0C\u5E72\u8106\u5E26\u4E0A\u6444\u5F71\u5E08\u4E00\u8D77\u53BB\uFF0C\u628A\u82B1\u7D6E\u4E5F\u62CD\u4E86\u3002", say(z, "\u8FD9\u5C31\u4ECE\u8BF7\u5047\u53D8\u6210\u51FA\u5DEE\u4E86\uFF1F")), offer("film", "\u8BA9\u4E3B\u529E\u4EBA\u51B3\u5B9A\u63A5\u4E0D\u63A5\u53D7\u6444\u5F71\u5E08", "\u4F60\u8BA9" + y + "\u53BB\u8DDF\u4E3B\u529E\u4EBA\u8C08\uFF0C\u8C08\u4E0D\u6210\u4ECD\u4EE5\u7403\u961F\u5B89\u6392\u4E3A\u5148\u3002")) : mode === "argue" ? (lines.push(say(z, "\u4ED6\u80FD\u8BF7\u5047\uFF0C\u6211\u4E0B\u6B21\u662F\u4E0D\u662F\u4E5F\u80FD\u8D70\uFF1F"), j + "\u95EE\u80FD\u4E0D\u80FD\u7ED9\u6240\u6709\u4EBA\u4E00\u4E2A\u51C6\u8BDD\u3002"), offer("equal", "\u4E24\u4EBA\u90FD\u53E6\u7EA6\u65F6\u95F4\u8865\u62CD", j + "\u53BB\u627E\u6444\u5F71\u5E08\u6539\u7EA6\uFF0C\u8D39\u7528\u548C\u6863\u671F\u90FD\u8FD8\u8981\u8C08\u3002")) : (lines.push(say(z, "\u6211\u66FF\u4F60\u53BB\u4E00\u8D9F\u5427\uFF0C\u5C31\u662F\u4E0D\u77E5\u9053\u4ED6\u4EEC\u8981\u7684\u662F\u54B1\u4EEC\u961F\uFF0C\u8FD8\u662F\u4F60\u672C\u4EBA\u3002")), offer("sub", "\u8BA9" + y + "\u4EE3\u4E3A\u51FA\u5E2D\u6D3B\u52A8", "\u5148\u8BA9\u4E3B\u529E\u4EBA\u786E\u8BA4\u6362\u4EBA\uFF0C" + x + "\u7167\u5E38\u62CD\u7167\u3002")), goal === "compromise" || rnd("backup") < 0.5 ? offer("reschedule", "\u66FF\u4ED6\u5411\u4E3B\u529E\u4EBA\u7533\u8BF7\u6539\u65F6\u95F4", "\u4F60\u8BA9" + j + "\u51FA\u9762\u534F\u8C03\uFF0C\u6CA1\u8C08\u59A5\u5C31\u4F18\u5148\u62CD\u7167\u3002") : offer("excuse", "\u51C6\u5047\uFF0C\u53E6\u7EA6\u4ED6\u5355\u72EC\u8865\u62CD", "\u7403\u961F\u8FD9\u8FB9\u6279\u4E86\u5047\uFF0C\u62CD\u6444\u65B9\u90A3\u8FB9\u7531\u4F60\u89E3\u91CA\u3002");
  } else {
    let [title0, thing, marking, gag] = take2(things, "object", (v) => v[0], 11);
    remember2("object", title0), item = { thing, marking, gag }, title = title0, goal = weight(["show", "keep", "share", "sell"], (g) => rnd("a" + g) * 2 + { show: A.direct, keep: A.firm, share: A.care, sell: A.aim }[g] * 0.43);
    let why = { show: "\u6253\u7B97\u5728\u4E0B\u4E00\u6B21\u7403\u8FF7\u89C1\u9762\u4F1A\u4E0A\u62FF\u51FA\u6765\u663E\u6446", keep: "\u7279\u610F\u53EE\u5631\u522B\u4EBA\u522B\u78B0", share: "\u60F3\u62BD\u5956\u9001\u7ED9\u4E00\u540D\u7403\u8FF7", sell: "\u6253\u7B97\u7B7E\u4E0A\u540D\u62CD\u5356" }[goal];
    recall = x + "\u5E26\u6765" + thing + "\uFF0C" + why + "\u3002" + marking + "\u3002";
    let candidate = [
      ["replica", B.aim * 0.34 + B.direct * 0.2],
      ["price", B.firm * 0.21 + A.direct * 0.12, goal === "sell" || goal === "show"],
      ["rights", B.care * 0.2 + P(u).aim * 0.24],
      ["customs", B.duty * 0.35],
      ["lucky", -B.duty * 0.3, goal !== "sell"],
      ["loan", B.care * 0.2 + bond3 * 0.2],
      ["flip", B.aim * 0.37, goal !== "sell"],
      ["fake", B.direct * 0.32],
      ["public", B.direct * 0.3 + P(u).care * 0.2, goal !== "share"],
      ["hide", -bond3 * 0.4 + B.firm * 0.28]
    ];
    mode = weight(candidate.filter((v) => v[2] !== !1), ([g, t]) => rnd("mode" + g) * 1.8 + t - Math.max(0, 3 - C.last("mode/" + g)) * 3)[0], mode === "replica" ? (lines.push(y + "\u628A\u7167\u7247\u505A\u6210\u4E86\u4E00\u5957\u8D34\u7EB8\uFF0C\u5DF2\u7ECF\u6536\u4E86\u7B2C\u4E00\u7B14\u8BA2\u91D1\u3002", say(a, "\u4ED6\u8FD8\u628A\u6211\u540D\u5B57\u4E5F\u5370\u4E0A\u53BB\u4E86\u3002\u8FD9\u751F\u610F\u5230\u5E95\u7B97\u8C01\u7684\uFF1F")), offer("license", "\u8BA9\u4E24\u4EBA\u8C08\u5206\u6210\uFF0C\u8C08\u4E0D\u62E2\u5C31\u9000\u8BA2", "\u4F60\u8981\u6C42\u5148\u628A\u8BA2\u91D1\u5C01\u5B58\u3002\u4E24\u4E2A\u4EBA\u5F97\u5750\u5230\u4E00\u8D77\u8C08\u3002")) : mode === "price" ? (lines.push(y + "\u66FF\u5B83\u5F00\u4E86\u4E2A\u4EF7\u3002" + w + "\u5F53\u573A\u628A\u94B1\u8F6C\u4E86\u8FC7\u6765\u3002", say(a, "\u6211\u4E0D\u662F\u4E0D\u5356\u3002\u53EF\u4ED6\u628A\u6570\u5B57\u540E\u9762\u90A3\u4E2A\u201C\u4E07\u201D\u5B57\u6F0F\u4E86\u3002")), offer("price", "\u8BA9" + w + "\u81EA\u5DF1\u51B3\u5B9A\u662F\u5426\u6309\u539F\u4EF7\u4E70", "\u4F60\u9000\u56DE\u4E86\u90A3\u7B14\u96F6\u94B1\uFF0C\u628A\u7269\u4E3B\u7684\u771F\u5B9E\u8981\u4EF7\u544A\u8BC9\u4E86\u4ED6\u3002")) : mode === "rights" ? (lines.push(y + "\u8BF7" + w + "\u6765\u62CD\u4E86\u6BB5\u5F00\u7BB1\u89C6\u9891\u3002", say(a, "\u6211\u81EA\u5DF1\u8FD8\u6CA1\u53D1\u8FC7\u7167\u7247\uFF0C\u4ED6\u5012\u5148\u7ED9\u5168\u7F51\u770B\u5B8C\u4E86\u3002"), j + "\u5DF2\u7ECF\u63A5\u5230\u4E86\u8D5E\u52A9\u5546\u7684\u5408\u4F5C\u9080\u8BF7\u3002"), offer("edit", "\u7531\u7269\u4E3B\u51B3\u5B9A\u89C6\u9891\u53BB\u7559\u548C\u662F\u5426\u63A5\u5E7F\u544A", "\u539F\u89C6\u9891\u6682\u65F6\u4E0B\u67B6\u3002" + x + "\u4EB2\u81EA\u8DDF\u8D5E\u52A9\u5546\u8C08\u6761\u4EF6\u3002")) : mode === "customs" ? (lines.push(y + "\u7ED9\u5B83\u8D34\u4E86\u4E00\u5F20\u201C\u4FF1\u4E50\u90E8\u8D44\u4EA7\u201D\u7684\u6807\u7B7E\u3002" + j + "\u5DF2\u7ECF\u767B\u8BB0\u5165\u5E93\u3002", say(z, "\u8C01\u8BA9\u4F60\u6446\u5728\u90A3\u5806\u6350\u8D60\u54C1\u91CC\uFF1F")), offer("proof", "\u8BF7" + N(u) + "\u8C03\u51FA\u5165\u5E93\u5F55\u50CF", "\u4F60\u8BA9\u53CC\u65B9\u90FD\u5148\u522B\u52A8\u4E1C\u897F\uFF0C\u770B\u662F\u8C01\u628A\u5B83\u653E\u8FC7\u53BB\u7684\u3002")) : mode === "lucky" ? (lines.push(y + "\u8BA4\u5B9A\u8FD9\u662F\u7403\u961F\u7684\u5409\u7965\u7269\uFF0C\u63D0\u8BAE\u5728\u4E0B\u573A\u6BD4\u8D5B\u65F6\u628A\u5B83\u6446\u8FDB\u66F4\u8863\u5BA4\u3002", say(a, "\u8981\u662F\u8F93\u4E86\uFF0C\u8C01\u8D1F\u8D23\u62E6\u7740\u4ED6\u4EEC\u522B\u5F80\u5783\u573E\u6876\u91CC\u6254\uFF1F")), offer("charm", "\u501F\u7403\u961F\u4E00\u573A\uFF0C\u5148\u627E\u7269\u4E3B\u5F81\u6C42\u540C\u610F", "\u4F60\u8BA9" + y + "\u7B7E\u6536\u4FDD\u7BA1\uFF0C\u8D62\u4E86\u4E5F\u5F97\u5F52\u8FD8\u3002")) : mode === "loan" ? (lines.push(say(z, "\u6211\u53EA\u662F\u501F\u7ED9" + w + "\u7528\u4E00\u4E0B\uFF0C\u4ED6\u8BF4\u4ED6\u8DDF\u4F60\u8BF4\u597D\u4E86\u3002"), say(h, "\u6211\u8BF4\u7684\u662F\uFF0C\u89C1\u4E86\u9762\u6211\u4F1A\u8DDF\u4ED6\u8BF4\u3002")), offer("fetch", "\u8BA9" + w + "\u76F4\u63A5\u5F52\u8FD8\uFF0C\u5E76\u89E3\u91CA\u6E05\u695A", w + "\u7B54\u5E94\u4E0B\u6B21\u89C1\u9762\u5E26\u56DE\u6765\u3002")) : mode === "flip" ? (lines.push(y + "\u6CA1\u95EE\u7269\u4E3B\u5C31\u628A\u4E1C\u897F\u6302\u5230\u4E86\u4E8C\u624B\u5E73\u53F0\u3002" + j + "\u5DF2\u7ECF\u6536\u5230\u4E00\u5F20\u6210\u4EA4\u622A\u56FE\u3002", say(z, "\u6211\u628A\u4EF7\u683C\u591A\u5199\u4E86\u4E24\u4E2A\u96F6\uFF0C\u8C01\u77E5\u9053\u771F\u6709\u4EBA\u4E70\uFF01")), offer("sell", "\u95EE\u7269\u4E3B\u613F\u4E0D\u613F\u610F\u6309\u8FD9\u4E2A\u4EF7\u683C\u6210\u4EA4", "\u94B1\u5F52\u7269\u4E3B\u3002" + x + "\u4E0D\u70B9\u5934\u5C31\u7531" + y + "\u5411\u4E70\u5BB6\u9000\u6B3E\u3002")) : mode === "fake" ? (lines.push(y + "\u62CD\u4E86\u5F20\u7167\u7247\u53D1\u5230\u961F\u7FA4\uFF0C\u8BF4\u62BD\u5956\u5C31\u80FD\u8D62\u8FD9\u4E2A\u3002" + w + "\u5DF2\u7ECF\u622A\u4E86\u56FE\u3002", say(h, "\u6211\u4E2D\u4E86\u3002\u4F60\u4EEC\u73B0\u5728\u544A\u8BC9\u6211\u662F\u5F00\u73A9\u7B11\u7684\uFF1F")), offer("make", "\u8BA9" + y + "\u81EA\u5DF1\u627E\u4E00\u6837\u7684\u4E1C\u897F\u5151\u4ED8", "\u539F\u4EF6\u5F52" + x + "\u3002" + y + "\u5F97\u81EA\u5DF1\u53BB\u627E\u7B2C\u4E8C\u4EF6\uFF0C\u627E\u4E0D\u5230\u5C31\u5F53\u9762\u8BF4\u660E\u3002")) : mode === "public" ? (lines.push(y + "\u64C5\u81EA\u628A\u4E1C\u897F\u501F\u7ED9\u4E86" + j + "\u3002\u4FF1\u4E50\u90E8\u5DF2\u7ECF\u628A\u5B83\u5217\u4E3A\u4E0B\u4E00\u573A\u7684\u62BD\u5956\u5956\u54C1\u3002", say(a, "\u4F60\u4EEC\u8FDE\u5151\u5956\u65F6\u95F4\u90FD\u5B9A\u4E86\uFF0C\u6CA1\u4EBA\u8BB0\u5F97\u95EE\u6211\uFF1F")), offer("ask", "\u8BF7" + N(u) + "\u5F53\u9762\u5F81\u6C42\u540C\u610F", "\u53EA\u6709\u7269\u4E3B\u70B9\u5934\uFF0C\u4FF1\u4E50\u90E8\u624D\u80FD\u7EE7\u7EED\u62BD\u5956\u3002")) : (lines.push(y + "\u628A\u4E1C\u897F\u85CF\u4E86\u8D77\u6765\uFF0C\u540E\u6765\u53D1\u73B0\u85CF\u4E1C\u897F\u7684\u7EB8\u7BB1\u5DF2\u88AB\u8FD0\u8D70\u3002", say(z, "\u6211\u8BB0\u5F97\u7BB1\u5B50\u4E0A\u5199\u7740\u66F4\u8863\u5BA4\u3002"), j + "\u6307\u7740\u5355\u5B50\u8BF4\uFF1A\u201C\u5BA2\u961F\u66F4\u8863\u5BA4\u3002\u201D"), offer("rival", "\u8BF7\u4FF1\u4E50\u90E8\u8054\u7CFB\u5BA2\u961F", j + "\u5E26\u7740\u7269\u4E3B\u63D0\u4F9B\u7684\u7167\u7247\u53BB\u95EE\u5BF9\u65B9\u961F\u52A1\u3002"));
    let stop2 = {
      replica: ["\u7ACB\u5373\u505C\u5370\uFF0C\u9000\u8FD8\u8BA2\u91D1", "\u8D34\u7EB8\u5168\u90E8\u6536\u56DE\uFF0C\u8C01\u4E5F\u4E0D\u80FD\u79C1\u4E0B\u62FF\u7403\u5458\u7684\u540D\u5B57\u505A\u751F\u610F\u3002"],
      price: ["\u9000\u94B1\uFF0C\u4E0D\u518D\u8BAE\u4EF7", "\u4F60\u8BA9\u4E24\u540D\u961F\u53CB\u5F53\u9762\u8BF4\u6E05\uFF0C\u8FD9\u7B14\u4E70\u5356\u53D6\u6D88\u3002"],
      rights: ["\u5220\u9664\u89C6\u9891\uFF0C\u8C22\u7EDD\u5E7F\u544A", "\u4F60\u8BA9\u62CD\u89C6\u9891\u7684\u4E24\u4EBA\u4EB2\u81EA\u5411\u7269\u4E3B\u89E3\u91CA\u3002"],
      customs: ["\u5148\u8FD8\u7ED9\u7269\u4E3B\uFF0C\u518D\u8865\u624B\u7EED", "\u4F60\u8981\u6C42\u64A4\u9500\u5165\u5E93\u8BB0\u5F55\uFF0C\u8C01\u8D34\u7684\u6807\u7B7E\u8C01\u53BB\u8BF4\u660E\u3002"],
      lucky: ["\u4E1C\u897F\u5F52\u7269\u4E3B\uFF0C\u8BA9\u4ED6\u81EA\u5DF1\u6536\u597D", "\u4F60\u62D2\u7EDD\u628A\u79C1\u4EBA\u8D22\u7269\u53D8\u6210\u5168\u961F\u7684\u62A4\u8EAB\u7B26\u3002"],
      fake: ["\u53D6\u6D88\u62BD\u5956\uFF0C\u5411\u4E2D\u5956\u4EBA\u9053\u6B49", "\u4F60\u8BA9" + y + "\u4EB2\u81EA\u53BB\u8DDF" + w + "\u89E3\u91CA\u3002"],
      flip: ["\u53D6\u6D88\u8BA2\u5355\uFF0C\u7ED9\u4E70\u5BB6\u9000\u6B3E", "\u4F60\u8BA9" + y + "\u6536\u62FE\u6B8B\u5C40\uFF0C\u4E0D\u80FD\u62FF\u961F\u53CB\u7684\u4E1C\u897F\u5F00\u4EF7\u3002"],
      public: ["\u64A4\u4E0B\u5956\u54C1\uFF0C\u53E6\u627E\u66FF\u4EE3", "\u4F60\u628A\u6362\u5956\u54C1\u7684\u5DEE\u4E8B\u4EA4\u7ED9\u4E86" + y + "\u3002"],
      loan: ["\u8C01\u501F\u51FA\u53BB\u8C01\u53D6\u56DE", "\u4F60\u8BA9" + y + "\u8DD1\u4E00\u8D9F\uFF0C\u4EB2\u81EA\u628A\u4E1C\u897F\u62FF\u56DE\u6765\u3002"],
      hide: ["\u8BA9" + y + "\u8D1F\u8D23\u8FFD\u56DE\uFF0C\u8FFD\u4E0D\u56DE\u5C31\u7167\u4EF7\u8D54", "\u4F60\u8BA9" + y + "\u81EA\u5DF1\u8054\u7CFB\u5BA2\u961F\uFF0C\u4E5F\u7ED9\u4E86\u4ED6\u4E00\u6B21\u5F53\u9762\u9053\u6B49\u7684\u673A\u4F1A\u3002"]
    };
    offer("undo", ...stop2[mode]);
  }
  remember2("mode", mode);
  let shape = [kind, goal, mode].join("/"), key3 = kind + "/" + title + "/" + mode, arc = { mode, fact: kind, motive: goal, a, z, official: u, shape, base: kind };
  return D.series.push(arc), mark(C, key3, a, z), rnd("first") < 0.5 && choices.reverse(), {
    a,
    b: z,
    key: key3,
    title,
    recall,
    lines,
    choices,
    later: !0,
    family: kind,
    participants: [u, h],
    audit: arc,
    plan: { a, z, official: u, helper: h, item, mode, goal, shape, family: kind }
  };
}
function settleIncident(C, o, m) {
  let { D, F, P, name: N, rnd, rel: rel2 } = C, { a, z, official: u, helper: h, item, mode, policy: k } = o, x = N(a), y = N(z), w = N(h), j = F.jobs[u] + N(u), f = F.coach, path = [mode, k], effects2 = [], lines = [], chances = [], tell2 = (t) => lines.push(t), speak = (id2, t) => lines.push(say(id2, t)), tryFor = (name, p) => {
    let score2 = bound(p), ok = rnd(o.id + name) < score2;
    return path.push(name + (ok ? "+" : "-")), chances.push([name, Math.round(score2 * 100), ok]), ok;
  }, friend = (i, v, d) => effects2.push([i, v, d]), favor = (who2, by, what) => D.log.push({ type: "favor", y: F.y, debtor: who2, creditor: by, what }), social = 0.09 * rel2(a, z) + 0.05 * P(z).care;
  if (o.family === "visit") {
    let ok = !1, player = a;
    if (k === "dash")
      ok = tryFor("traffic", 0.59 + social + 0.04 * P(z).duty), ok ? (tell2(y + "\u63D0\u524D\u628A\u8F66\u5934\u8C03\u4E86\u8FC7\u6765\u3002\u62CD\u5B8C\u7B2C\u4E00\u5F20\uFF0C\u4E24\u4EBA\u5C31\u8D76\u4E0A\u4E86\u6D3B\u52A8\u3002"), favor(a, z, item.event + "\u63A5\u9001"), friend(a, z, 1)) : (tell2("\u7B2C\u4E00\u5F20\u7167\u7247\u91CC\uFF0C" + x + "\u95ED\u7740\u773C\u3002\u7B49\u5230\u6444\u5F71\u5E08\u6EE1\u610F\uFF0C\u6D3B\u52A8\u5DF2\u7ECF\u6563\u4E86\u3002"), speak(z, "\u7B2C\u4E00\u6B21\u89C1\u6709\u4EBA\u95ED\u7740\u773C\u90FD\u80FD\u628A\u8DEF\u5835\u6B7B\u3002"));
    else if (k === "film")
      ok = tryFor("host", 0.49 + 0.06 * P(u).direct + social), ok ? (tell2("\u4E3B\u529E\u4EBA\u540C\u610F\u4E86\uFF0C" + j + "\u5E26\u7740\u6444\u5F71\u5E08\u4E00\u8D77\u8D76\u5230\u3002"), friend(a, u, 1)) : tell2("\u4E3B\u529E\u4EBA\u542C\u8BF4\u8FD8\u6709\u6444\u5F71\u5E08\uFF0C\u5A49\u62D2\u4E86\u3002" + x + "\u7559\u4E0B\u6765\u62CD\u5408\u7167\u3002");
    else if (k === "sub")
      ok = tryFor("standin", 0.58 + social + 0.05 * P(z).direct), player = z, ok ? (tell2(y + "\u4EE3\u66FF" + x + "\u53BB\u4E86\u73B0\u573A\uFF0C" + x + "\u7559\u5728\u961F\u91CC\u62CD\u7167\u3002"), friend(a, z, 1), favor(a, z, item.event + "\u9876\u73ED")) : (tell2("\u4E3B\u529E\u4EBA\u53EA\u80AF\u7B49" + x + "\u672C\u4EBA\u3002" + y + "\u521A\u6362\u597D\u8863\u670D\u5C31\u88AB\u53EB\u4E86\u56DE\u6765\u3002\u4E24\u4EBA\u90FD\u7559\u4E0B\u62CD\u7167\u3002"), P(z).firm > 0 && friend(z, f, -1));
    else if (k === "reschedule" || k === "equal") {
      let contact = k === "equal" ? "\u6444\u5F71\u5E08" : "\u4E3B\u529E\u4EBA";
      ok = tryFor("schedule", 0.54 + 0.05 * P(u).care + 0.05 * rel2(a, u)), tell2(ok ? contact + "\u613F\u610F\u53E6\u7EA6\u65F6\u95F4\uFF0C" + x + "\u4E24\u5934\u90FD\u6CA1\u803D\u8BEF\u3002" : contact + "\u6CA1\u80FD\u6539\u671F\u3002" + x + "\u7559\u961F\u62CD\u7167\uFF0C\u4EB2\u81EA\u6253\u7535\u8BDD\u5411\u6D3B\u52A8\u90A3\u8FB9\u9053\u6B49\u3002"), ok && friend(a, u, 1);
    } else
      ok = !0, tell2(x + "\u83B7\u51C6\u79BB\u5F00\u3002"), tryFor("edit", 0.56 + 0.07 * P(u).care) ? tell2("\u6444\u5F71\u5E08\u628A\u8865\u62CD\u7684\u4EBA\u50CF\u653E\u8FDB\u4E86\u5408\u7167\u3002\u6CA1\u4EBA\u53D1\u73B0\u591A\u51FA\u6765\u7684\u90A3\u53EA\u624B\uFF0C\u76F4\u5230\u961F\u533B\u5F00\u59CB\u6570\u3002") : (tell2("\u6444\u5F71\u5E08\u62BD\u4E0D\u51FA\u65F6\u95F4\u8865\u62CD\uFF0C" + j + "\u53EA\u597D\u628A\u5408\u7167\u6539\u6210\u4E86\u534A\u8EAB\u62FC\u56FE\u3002"), friend(u, f, -1)), mode === "argue" && friend(z, f, -1);
    if (ok) {
      let tag = sides[item.event];
      tell2(N(player) + "\u56DE\u6765\u7684\u65F6\u5019\uFF0C" + tag), friend(a, f, 1);
    } else P(a).firm >= 1 && !tryFor("accept", 0.55 + 0.1 * rel2(a, f)) ? (friend(a, f, -1), speak(a, "\u4EE5\u540E\u6709\u96C6\u4F53\u5B89\u6392\uFF0C\u80FD\u4E0D\u80FD\u63D0\u524D\u544A\u8BC9\u6211\uFF1F")) : speak(a, "\u81F3\u5C11\u7167\u7247\u91CC\u6211\u5F97\u7AD9\u524D\u6392\u5427\u3002");
  } else {
    let value = 0.54 + 0.1 * rel2(a, f) + 0.06 * P(a).care - 0.06 * P(a).firm, back = !0, peace = !1, publicity = !1;
    if (["replica", "rights", "customs", "lucky", "price"].includes(mode)) {
      let win = m.g[0] > m.g[1] || m.g[0] === m.g[1] && m.pen === F.team, who2 = mode === "rights" ? h : z;
      if (k === "undo") {
        let done = tryFor("makeRight", 0.75 + 0.09 * P(who2).duty + 0.06 * rel2(who2, f));
        tell2(done ? { replica: "\u4E70\u5BB6\u5168\u90E8\u62FF\u5230\u4E86\u9000\u6B3E\u3002\u6709\u4EBA\u4E13\u95E8\u95EE\uFF0C\u90A3\u5F20\u901A\u77E5\u80FD\u4E0D\u80FD\u4E5F\u505A\u6210\u8D34\u7EB8\u3002", price: w + "\u62FF\u5230\u9000\u6B3E\u540E\uFF0C\u8BA4\u771F\u6570\u4E86\u4E00\u904D\u5C0F\u6570\u70B9\u3002", customs: y + "\u4EB2\u624B\u6495\u4E0B\u6807\u7B7E\uFF0C\u53D1\u73B0\u5E95\u4E0B\u8FD8\u8D34\u7740\u4E00\u5F20\u53BB\u5E74\u7684\u3002", rights: w + "\u5220\u4E86\u89C6\u9891\u3002\u8D5E\u52A9\u5546\u6700\u540E\u51B3\u5B9A\u53EA\u62CD\u4E00\u4E2A\u7A7A\u7BB1\u5B50\u3002", lucky: y + "\u6084\u6084\u5728\u67DC\u95E8\u4E0A\u753B\u4E86\u4E2A\u7F29\u5C0F\u7248\uFF0C\u8BF4\u753B\u51FA\u6765\u4E5F\u7B97\u3002" }[mode] : who2 === h ? w + "\u5220\u6389\u4E86\u89C6\u9891\uFF0C\u5374\u6CA1\u5411\u7269\u4E3B\u9053\u6B49\u3002" : y + "\u7167\u529E\u4E86\uFF0C\u4F46\u4E0D\u80AF\u627F\u8BA4\u81EA\u5DF1\u6709\u9519\u3002"), done ? friend(a, f, 1) : friend(a, who2, -1);
      } else if (k === "license") {
        let deal = tryFor("bargain", value + social);
        tell2(deal ? x + "\u8981\u8D70\u4E86\u516D\u6210\u3002" + y + "\u8BF4\u597D\uFF0C\u8F6C\u5934\u628A\u4ED6\u8BA8\u4EF7\u8FD8\u4EF7\u7684\u8868\u60C5\u4E5F\u5370\u8FDB\u4E86\u4E0B\u4E00\u7248\u3002" : "\u53CC\u65B9\u90FD\u8981\u4E03\u6210\u3002" + j + "\u62FF\u6765\u4E00\u53F0\u8BA1\u7B97\u5668\uFF0C\u6CA1\u80FD\u8BF4\u670D\u4EFB\u4F55\u4EBA\u3002\u8BA2\u91D1\u539F\u8DEF\u9000\u56DE\u3002"), friend(a, z, deal ? 1 : -1);
      } else if (k === "price") {
        let bid = tryFor("buy", 0.18 + 0.07 * P(h).aim);
        tell2(bid ? w + "\u771F\u4ED8\u4E86\u94B1\u3002" + x + "\u62B1\u7740\u6536\u6B3E\u8BB0\u5F55\u770B\u4E86\u597D\u51E0\u904D\uFF0C\u5F00\u59CB\u540E\u6094\u5356\u4FBF\u5B9C\u4E86\u3002" : w + "\u8BA4\u771F\u770B\u4E86\u770B\u62A5\u4EF7\uFF0C\u95EE\u80FD\u4E0D\u80FD\u5148\u4E70\u4E2A\u5305\u88C5\u76D2\u3002\u4E1C\u897F\u7559\u5728\u4E86" + x + "\u624B\u91CC\u3002"), bid && friend(a, h, 1);
      } else if (k === "proof") {
        let mix = tryFor("relocate", 0.44 + 0.08 * P(a).duty);
        tell2(mix ? "\u5F55\u50CF\u91CC\uFF0C" + y + "\u4E3A\u4E86\u817E\u5730\u65B9\uFF0C\u628A\u4E1C\u897F\u642C\u8FDB\u4E86\u6350\u8D60\u533A\u3002\u968F\u540E\u4ED6\u81EA\u5DF1\u6765\u8D34\u4E86\u6807\u7B7E\u3002" : "\u753B\u9762\u91CC\u662F" + x + "\u4EB2\u624B\u653E\u8FDB\u53BB\u7684\u3002" + y + "\u8981\u6C42\u4ED6\u5012\u56DE\u53BB\u518D\u770B\u4E00\u6B21\u3002"), tell2("\u66F4\u6B63\u4E86\u767B\u8BB0\u540E\uFF0C\u4E1C\u897F\u5F52\u8FD8\u7269\u4E3B\u3002"), friend(mix ? z : a, u, -1);
      } else if (k === "edit") {
        let agree = tryFor("edit", value + 0.07 * P(a).aim);
        tell2(agree ? x + "\u540C\u610F\u63A5\u5E7F\u544A\uFF0C\u6761\u4EF6\u662F" + y + "\u548C" + w + "\u6309\u539F\u6837\u628A\u4E1C\u897F\u88C5\u56DE\u53BB\uFF0C\u8BA9\u4ED6\u518D\u62C6\u4E00\u6B21\u3002" : "\u89C6\u9891\u5220\u4E86\u3002" + x + "\u62D2\u7EDD\u4E86\u5E7F\u544A\uFF0C\u8BF7\u4E24\u4EBA\u5F53\u9762\u628A\u4E1C\u897F\u88C5\u56DE\u539F\u6837\u3002"), friend(a, f, 1), friend(a, z, agree ? 1 : -1);
      } else {
        let lent = tryFor("lend", value + 0.09 * rel2(a, z));
        tell2(lent ? win ? "\u7403\u961F\u8D62\u4E86\u3002" + y + "\u6309\u7EA6\u628A\u4E1C\u897F\u8FD8\u56DE\u53BB\uFF0C\u968F\u540E\u62B1\u7740\u7A7A\u76D2\u5B50\u95EE\u80FD\u4E0D\u80FD\u53EA\u501F\u5305\u88C5\u3002" : "\u7403\u961F\u6CA1\u8D62\u3002" + y + "\u628A\u4E1C\u897F\u5B8C\u597D\u4EA4\u8FD8\uFF0C\u6084\u6084\u5212\u6389\u4E86\u81EA\u5DF1\u5199\u7684\u4F7F\u7528\u8BF4\u660E\u3002" : x + "\u6CA1\u540C\u610F\u3002" + y + "\u53EA\u80FD\u5BF9\u7740\u7167\u7247\u8BB8\u613F\u3002"), lent && friend(a, z, 1);
      }
    } else
      k === "sell" || k === "ask" ? tryFor("consent", value + (o.goal === "keep" ? -0.25 : 0.08)) ? (tell2(x + "\u70B9\u4E86\u5934\u3002" + (k === "sell" ? "\u4E70\u5BB6\u4ED8\u6E05\u4E86\u6B3E\uFF0C\u94B1\u4E00\u5206\u4E0D\u5C11\u4EA4\u7ED9\u4E86\u4ED6\u3002" : "\u7403\u8FF7\u4F1A\u7167\u5E38\u5F00\u5956\uFF0C\u4E2D\u5956\u8005\u9886\u8D70\u4E86\u5956\u54C1\u3002")), back = !1, peace = !0, publicity = !0) : tell2(x + "\u4E0D\u540C\u610F\uFF0C" + (k === "sell" ? y + "\u7ED9\u4E70\u5BB6\u9000\u4E86\u6B3E\u3002" : j + "\u4E34\u65F6\u6362\u4E86\u4E00\u4EFD\u5956\u54C1\u3002")) : k === "make" ? tryFor("duplicate", 0.47 + social) ? (tell2(y + "\u8FD8\u771F\u505A\u51FA\u4E86\u7B2C\u4E8C\u4EF6\u3002" + w + "\u62B1\u7740\u65B0\u505A\u7684\u90A3\u4EFD\u8D70\u4E86\u3002"), friend(z, h, 1), peace = !0, publicity = !0) : (tell2(y + "\u6CA1\u627E\u5230\u7B2C\u4E8C\u4EF6\uFF0C\u5411" + w + "\u627F\u8BA4\u62BD\u5956\u662F\u81EA\u5DF1\u7F16\u7684\u3002"), friend(z, h, -1)) : k === "fetch" ? (tell2(w + "\u4EB2\u624B\u628A\u4E1C\u897F\u4EA4\u8FD8\u7ED9" + x + "\u3002"), peace = tryFor("trust", value + 0.08 * rel2(a, h)), peace ? friend(a, h, 1) : friend(a, h, -1)) : mode === "hide" ? (back = tryFor("parcel", k === "rival" ? 0.85 : 0.52 + social), tell2(back ? k === "rival" ? "\u5BA2\u961F\u56DE\u4E86\u4FE1\u3002\u201C\u4E1C\u897F\u5DF2\u7ECF\u5BC4\u56DE\u3002\u4E0B\u6B21\u60F3\u4EA4\u6362\uFF0C\u9001\u7403\u8863\u5C31\u884C\u3002\u201D" : y + "\u628A\u5FEB\u9012\u8D39\u7684\u8D26\u5355\u585E\u8FDB\u4E86\u81EA\u5DF1\u7684\u978B\u91CC\uFF0C\u5047\u88C5\u8FD9\u8D9F\u4EC0\u4E48\u4E5F\u6CA1\u82B1\u3002" : y + "\u6CA1\u627E\u56DE\u6765\uFF0C\u53EA\u80FD\u81EA\u5DF1\u638F\u94B1\u8D54\u4E86\u3002"), !back && k === "rival" && tell2("\u4E22\u4E1C\u897F\u7684\u8D23\u4EFB\u4ECD\u5728\u4ED6\u3002")) : tell2({ public: j + "\u64A4\u4E86\u62BD\u5956\u9884\u544A\u3002", flip: y + "\u53D6\u6D88\u4E86\u8BA2\u5355\u5E76\u5168\u989D\u9000\u6B3E\u3002", fake: y + "\u627F\u8BA4\u62BD\u5956\u662F\u5047\u7684\uFF0C" + w + "\u628A\u622A\u56FE\u8D34\u5728\u4E86\u4ED6\u67DC\u95E8\u4E0A\u3002", loan: w + "\u628A\u4E1C\u897F\u8FD8\u7ED9\u4E86" + y + "\u3002" }[mode]), back && k !== "fetch" && mode !== "fake" && mode !== "flip" && tell2("\u4E1C\u897F\u56DE\u5230\u4E86" + x + "\u624B\u91CC\u3002"), !peace && k !== "fetch" && (peace = tryFor("apology", value + social + (back ? 0 : -0.24))), peace ? (friend(a, z, 1), !publicity && P(a).direct > 0 && speak(a, mode === "loan" ? "\u4E0B\u56DE\u501F\u4E1C\u897F\uFF0C\u4E09\u4E2A\u4EBA\u540C\u65F6\u5728\u573A\u3002" : mode === "hide" ? "\u518D\u85CF\u4E00\u6B21\uFF0C\u8FDE\u4F60\u4E5F\u4E00\u8D77\u5BC4\u8D70\u3002" : "\u4E0B\u6B21\u5148\u95EE\u3002\u6211\u7684\u7535\u8BDD\u4F60\u603B\u6709\u5427\u3002")) : (friend(a, z, -1), speak(a, mode === "hide" ? "\u4E0B\u573A\u522B\u5750\u6211\u65C1\u8FB9\uFF0C\u6211\u4ECA\u5929\u4E0D\u60F3\u518D\u542C\u4F60\u89E3\u91CA\u4E86\u3002" : mode === "loan" ? "\u6211\u5230\u5E95\u5F97\u7ED9\u51E0\u4E2A\u4EBA\u6253\u7535\u8BDD\u624D\u80FD\u627E\u56DE\u81EA\u5DF1\u7684\u4E1C\u897F\uFF1F" : "\u4F60\u4EEC\u5168\u90FD\u5546\u91CF\u597D\u4E86\u3002\u552F\u72EC\u5FD8\u4E86\u8DDF\u6211\u5546\u91CF\u3002")), (publicity || back && peace) && tell2(item.gag + "\u3002");
  }
  return { lines, text: lines.map((v) => typeof v == "string" ? v : N(v.id) + "\uFF1A\u201C" + v.text + "\u201D").join(" "), effects: effects2, path, chances };
}
var sides = {
  \u5A5A\u5BB4: "\u6000\u91CC\u591A\u4E86\u4E00\u675F\u6367\u82B1\u3002\u65B0\u90CE\u95EE\u4ED6\u6709\u6CA1\u6709\u5174\u8DA3\u76F4\u63A5\u7EED\u7EA6\u5230\u4E0B\u4E00\u573A\u5A5A\u793C\u3002",
  \u751F\u65E5\u6D3E\u5BF9: "\u58F0\u97F3\u6BD4\u5531\u5B8C\u961F\u6B4C\u8FD8\u54D1\u3002\u5BFF\u661F\u5766\u767D\uFF0C\u8BA2\u5305\u95F4\u65F6\u628A\u4ED6\u7B97\u8FDB\u4E86\u6F14\u51FA\u9884\u7B97\u3002",
  \u5E97\u94FA\u5F00\u5F20: "\u624B\u91CC\u8FD8\u62CE\u7740\u534A\u622A\u5F69\u5E26\u3002\u5E97\u4E3B\u8BF4\u53E6\u4E00\u534A\u7B49\u4ED6\u4E0B\u56DE\u8FDB\u7403\u518D\u526A\u3002",
  \u7535\u7ADE\u51B3\u8D5B: "\u5934\u53D1\u77ED\u4E86\u4E00\u622A\u3002\u6CA1\u4EBA\u6562\u95EE\u662F\u8D62\u4E86\u514D\u8D39\u526A\u7684\uFF0C\u8FD8\u662F\u8F93\u4E86\u4ED8\u7684\u94B1\u3002",
  \u53A8\u623F\u6551\u706B: "\u8863\u670D\u4E0A\u4E00\u80A1\u8471\u82B1\u5473\u3002\u684C\u4E0A\u591A\u4E86\u5341\u51E0\u4EFD\u5199\u7740\u961F\u53CB\u540D\u5B57\u7684\u5916\u5356\u3002",
  \u62A2\u4EBA\u5927\u6218: "\u80F3\u818A\u4E0B\u9762\u5939\u7740\u4E00\u6761\u5145\u6C14\u91D1\u8170\u5E26\uFF0C\u975E\u8BF4\u8FD9\u4E5F\u7B97\u672C\u5B63\u51A0\u519B\u3002",
  \u540C\u5B66\u805A\u4F1A: "\u5E26\u56DE\u4E86\u4E00\u5F20\u5C0F\u5B66\u6BD4\u8D5B\u540D\u5355\u3002\u4ED6\u7684\u540D\u5B57\u8FD8\u771F\u5728\u4E0A\u9762\uFF0C\u5199\u5728\u201C\u642C\u7403\u95E8\u201D\u90A3\u680F\u3002",
  \u793E\u533A\u8BC4\u59D4: "\u88E4\u817F\u4E0A\u591A\u4E86\u4E00\u6392\u7259\u5370\u3002\u4ED6\u575A\u6301\u8BF4\u90A3\u53EA\u72D7\u8D8A\u4F4D\u5728\u5148\u3002",
  \u5F55\u8282\u76EE: "\u62FF\u56DE\u4E86\u9762\u5177\u3002\u8282\u76EE\u8FD8\u6CA1\u64AD\uFF0C\u7406\u53D1\u5E08\u5DF2\u7ECF\u4ECE\u540E\u8111\u52FA\u8BA4\u51FA\u4E86\u4ED6\u3002",
  \u5192\u540D\u4E0A\u8BFE: "\u7403\u978B\u4E0A\u591A\u4E86\u4E00\u9897\u5C0F\u7EA2\u82B1\u3002\u5B69\u5B50\u4EEC\u6295\u7968\u9009\u4ED6\u5F53\u4E86\u6700\u4F73\u9632\u5B88\u961F\u5458\u3002",
  \u76F4\u64AD\u62CD\u5356: "\u56F4\u7740\u90A3\u6761\u56F4\u5DFE\u3002\u4ED6\u8BF4\u51FA\u4EF7\u592A\u5FEB\uFF0C\u6CA1\u6536\u4F4F\u624B\u3002",
  \u620F\u4EFD\u5F88\u91CD: "\u63A5\u5230\u4E86\u5BFC\u6F14\u7684\u7535\u8BDD\u3002\u7B2C\u4E00\u6B21\u62CD\u5F97\u592A\u50CF\u771F\u6251\uFF0C\u660E\u5929\u8FD8\u5F97\u8865\u4E00\u4E2A\u4E0D\u52A8\u7684\u955C\u5934\u3002",
  \u8131\u53E3\u79C0: "\u8BD5\u56FE\u62A2\u8D70\u52A9\u6559\u7684\u624B\u673A\u3002\u524D\u6392\u5DF2\u7ECF\u628A\u5168\u7A0B\u5F55\u4E0B\u6765\u4E86\u3002",
  \u5BB6\u957F\u65E5: "\u8FD8\u5728\u5598\u6C14\u3002\u5BB6\u957F\u4EEC\u8BA4\u771F\u7ED9\u4ED6\u5E03\u7F6E\u4E86\u4E00\u5957\u4E0B\u5C4A\u6BD4\u8D5B\u7684\u4F53\u80FD\u8BA1\u5212\u3002"
}, daily = {
  match: [
    ["\u7535\u68AF\u91CC\u7684\u4E00\u573A\u7403", "\u7B49\u7535\u68AF\u65F6\u62FF\u7EB8\u56E2\u5F53\u7403\uFF0C\u62FF\u4E24\u53EA\u978B\u6446\u4E86\u4E2A\u7403\u95E8", "\u7535\u68AF\u5230\u4E86\uFF0C\u95E8\u4E00\u5F00\uFF0C\u7EB8\u56E2\u6EDA\u4E86\u8FDB\u53BB"],
    ["\u4E52\u4E53\u7403\u62CD", "\u5728\u9910\u5385\u62FF\u9505\u94F2\u6253\u8D77\u4E86\u4E52\u4E53\u7403", "\u53A8\u5E08\u628A\u7403\u62CD\u6536\u56DE\u53BB\u7092\u83DC\u4E86"],
    ["\u8FF7\u4F60\u9AD8\u5C14\u592B", "\u7528\u5438\u7BA1\u628A\u7CD6\u7403\u5F80\u7A7A\u676F\u5B50\u91CC\u5439", "\u9694\u58C1\u684C\u4EE5\u4E3A\u662F\u9910\u5385\u7684\u65B0\u8282\u76EE"],
    ["\u62A2\u8F66\u4F4D", "\u628A\u4E24\u4E2A\u7EB8\u7BB1\u6446\u6210\u8F66\u5E93\uFF0C\u7ED9\u73A9\u5177\u8F66\u7EC3\u5012\u5E93", "\u4FDD\u5B89\u8BF4\u73A9\u5177\u8F66\u4E5F\u5F97\u767B\u8BB0"],
    ["\u5976\u8336\u676F\u8D5B", "\u628A\u559D\u7A7A\u7684\u5976\u8336\u676F\u6446\u6210\u4E00\u6392\uFF0C\u7EC3\u4E60\u6295\u74F6\u76D6", "\u4FDD\u6D01\u963F\u59E8\u8FC7\u6765\u76F4\u63A5\u6536\u8D70\u4E86\u6574\u6392\u7403\u95E8"],
    ["\u6CE1\u6CAB\u5927\u6218", "\u628A\u6D17\u8F66\u7528\u7684\u6D77\u7EF5\u6254\u8FDB\u8FDC\u5904\u7684\u6876\u91CC", "\u53F8\u673A\u628A\u8F66\u5012\u4E86\u8FC7\u6765\uFF0C\u95EE\u4ED6\u4EEC\u4EC0\u4E48\u65F6\u5019\u6B63\u5F0F\u5F00\u5DE5"],
    ["\u70B9\u7403\u7814\u7A76", "\u7528\u684C\u4E0A\u7684\u7B77\u5B50\u642D\u7403\u95E8\uFF0C\u62FF\u9E4C\u9E51\u86CB\u7F5A\u70B9\u7403", "\u6700\u540E\u4E00\u9897\u7403\u88AB\u961F\u533B\u5403\u4E86"],
    ["\u95E8\u5C06\u70ED\u8EAB", "\u628A\u914D\u9910\u7684\u9762\u5305\u6254\u8D77\u6765\uFF0C\u7EC3\u4E60\u5355\u624B\u63A5\u7403", "\u53A8\u5E08\u770B\u4E86\u4E09\u8F6E\uFF0C\u7ED9\u9762\u5305\u6DA8\u4E86\u8EAB\u4EF7"],
    ["\u96E8\u5929\u65B0\u9879\u76EE", "\u628A\u4F1E\u5012\u8FC7\u6765\u653E\u5728\u5730\u4E0A\uFF0C\u5F80\u91CC\u4E22\u677E\u679C", "\u56ED\u4E01\u628A\u90A3\u628A\u4F1E\u8FDE\u540C\u677E\u679C\u4E00\u5757\u62FF\u8D70\u4E86"],
    ["\u811A\u6CD5\u5927\u8D5B", "\u7AD9\u5728\u8D70\u5ECA\u53E6\u4E00\u5934\uFF0C\u60F3\u4E00\u811A\u628A\u62D6\u978B\u8E22\u8FDB\u81EA\u5DF1\u5C4B", "\u5BF9\u9762\u5BA2\u623F\u5148\u628A\u95E8\u5173\u4E0A\u4E86"],
    ["\u9876\u7EA7\u8054\u8D5B", "\u8BD5\u7740\u7528\u5934\u9876\u4F4F\u4E00\u53EA\u6C14\u7403\u4E0D\u8BA9\u5B83\u843D\u5730", "\u6C14\u7403\u98D8\u5230\u4E86\u540A\u706F\u4E0A"],
    ["\u7EB8\u676F\u95E8\u5C06", "\u5728\u8BAD\u7EC3\u573A\u7528\u7EB8\u676F\u63A5\u5F39\u8D77\u6765\u7684\u7F51\u7403", "\u52A9\u6559\u8FC7\u6765\u95EE\u8FD9\u7B97\u54EA\u95E8\u5B50\u4E13\u9879\u8BAD\u7EC3"]
  ],
  boast: [
    ["\u5BFC\u822A\u5931\u7075", "\u81EA\u5DF1\u95ED\u7740\u773C\u775B\u90FD\u80FD\u4ECE\u7403\u573A\u8D70\u56DE\u57FA\u5730", "\u624B\u673A\u91CC\u7684\u6B65\u884C\u5BFC\u822A\u8FD8\u5F00\u7740"],
    ["\u53E3\u97F3\u9274\u5B9A", "\u5149\u542C\u4E24\u58F0\u54B3\u55FD\u5C31\u77E5\u9053\u662F\u54EA\u4F4D\u6559\u7EC3", "\u8FDE\u52A9\u6559\u90FD\u6CA1\u542C\u51FA\u90A3\u662F\u4ED6\u81EA\u5DF1\u4E0A\u5468\u7684\u5F55\u97F3"],
    ["\u8BC6\u4EBA\u7EDD\u6D3B", "\u53EA\u770B\u8DD1\u6B65\u59FF\u52BF\u5C31\u80FD\u8BA4\u51FA\u6BCF\u4F4D\u961F\u53CB", "\u8BA4\u9519\u7684\u7B2C\u4E00\u4E2A\u4EBA\u662F\u521A\u8DD1\u8FC7\u7684\u5FEB\u9012\u5458"],
    ["\u5929\u751F\u9002\u5408", "\u81EA\u5DF1\u8981\u662F\u8E22\u95E8\u5C06\uFF0C\u80AF\u5B9A\u80FD\u6251\u51FA\u961F\u91CC\u4E00\u534A\u7684\u70B9\u7403", "\u5B88\u95E8\u5458\u5DF2\u7ECF\u628A\u624B\u5957\u548C\u4E00\u4EFD\u514D\u8D23\u4E66\u653E\u5728\u684C\u4E0A"],
    ["\u7956\u4F20\u624B\u827A", "\u53EA\u8981\u6750\u6599\u9F50\u5168\uFF0C\u4E09\u5206\u949F\u5C31\u80FD\u505A\u51FA\u4E00\u684C\u83DC", "\u4ED6\u5E26\u6765\u7684\u6750\u6599\u662F\u4E00\u5F20\u5916\u5356\u5238"],
    ["\u8D85\u5F3A\u8BB0\u5FC6", "\u8BB0\u5F97\u81EA\u5DF1\u8E22\u8FC7\u7684\u6BCF\u4E00\u573A\u6BD4\u8D5B\u7684\u6BD4\u5206", "\u63D0\u95EE\u521A\u5230\u7B2C\u4E8C\u573A\uFF0C\u4ED6\u5C31\u8981\u6C42\u628A\u53CB\u8C0A\u8D5B\u5355\u5217"],
    ["\u4F53\u91CD\u4E4B\u8C1C", "\u521A\u521A\u8F7B\u4E86\u6574\u6574\u4E24\u516C\u65A4", "\u811A\u8FB9\u653E\u7740\u521A\u8131\u4E0B\u6765\u7684\u52A0\u91CD\u80CC\u5FC3"],
    ["\u8282\u594F\u611F", "\u81EA\u5DF1\u80FD\u542C\u811A\u6B65\u58F0\u5224\u65AD\u961F\u53CB\u5728\u60F3\u4EC0\u4E48", "\u4ED6\u8BF4\u5B8C\u5C31\u542C\u89C1\u4E86\u5341\u51E0\u53CC\u811A\u540C\u65F6\u5F80\u5916\u8D70"],
    ["\u7761\u7720\u51A0\u519B", "\u81EA\u5DF1\u4ECE\u6765\u4E0D\u6253\u547C\u565C", "\u5BA4\u53CB\u6709\u4E00\u4E2A\u4EE5\u4ED6\u540D\u5B57\u547D\u540D\u7684\u5F55\u97F3\u6587\u4EF6\u5939"],
    ["\u6570\u5B66\u5929\u624D", "\u8111\u5B50\u8F6C\u5F97\u6BD4\u8BA1\u7B97\u5668\u8FD8\u5FEB", "\u521A\u624D\u5206\u644A\u996D\u94B1\uFF0C\u4ED6\u4E00\u4E2A\u4EBA\u4ED8\u4E86\u4E09\u6B21"],
    ["\u5168\u52E4\u5956", "\u81EA\u5DF1\u4ECE\u6765\u6CA1\u8FDF\u5230\u8FC7", "\u52A9\u6559\u7FFB\u51FA\u90A3\u5929\u4ED6\u5728\u505C\u8F66\u573A\u8FDE\u4E0A\u4F1A\u8BAE\u7684\u89C6\u9891"],
    ["\u5916\u8BED\u5929\u8D4B", "\u5728\u56FD\u5916\u9910\u5385\u70B9\u83DC\u4ECE\u6765\u4E0D\u7528\u7FFB\u8BD1", "\u4E0A\u6B21\u4ED6\u70B9\u4E86\u4E09\u4EFD\u7259\u7B7E"]
  ],
  favors: [
    ["\u4EE3\u6536\u5FEB\u9012", "\u4EE3\u6536\u51E0\u4E2A\u5FEB\u9012", "\u4E00\u4E2A\u5C0F\u5305\u88F9\uFF0C\u5916\u52A0\u4E00\u53F0\u8DD1\u6B65\u673A"],
    ["\u5E2E\u5FD9\u905B\u72D7", "\u4E0B\u697C\u5E2E\u5FD9\u905B\u72D7", "\u4E24\u6761\u72D7\u548C\u4E00\u5F20\u6309\u516C\u91CC\u8BA1\u7684\u8DEF\u7EBF\u56FE"],
    ["\u501F\u6761\u6BDB\u5DFE", "\u501F\u6761\u5E72\u6BDB\u5DFE", "\u4E00\u53EA\u521A\u4ECE\u6CE5\u5751\u91CC\u722C\u51FA\u6765\u7684\u5927\u72D7"],
    ["\u884C\u674E\u4E92\u52A9", "\u5206\u4E00\u70B9\u884C\u674E\u91CD\u91CF", "\u516D\u7F50\u86CB\u767D\u7C89\u548C\u4E00\u526F\u54D1\u94C3"],
    ["\u8BD5\u83DC\u5458", "\u5E2E\u5FD9\u8BD5\u4E00\u53E3\u65B0\u83DC", "\u4E00\u9505\u8FD8\u5728\u5192\u70DF\u7684\u5DE7\u514B\u529B\u7096\u725B\u8089"],
    ["\u95E8\u7968\u8C01\u62FF", "\u4FDD\u7BA1\u51E0\u5F20\u7968", "\u4E00\u5927\u645E\u9700\u8981\u6309\u59D3\u6C0F\u6392\u597D\u987A\u5E8F\u7684\u56E2\u4F53\u7968"],
    ["\u7B7E\u540D\u4EFB\u52A1", "\u5E2E\u5FD9\u7ED9\u4EB2\u621A\u7B7E\u51E0\u4E2A\u540D", "\u88C5\u6EE1\u6574\u8F86\u5C0F\u63A8\u8F66\u7684\u8DB3\u7403"],
    ["\u62FC\u8F66", "\u987A\u8DEF\u634E\u4E0A\u4E00\u4EF6\u5C0F\u4E1C\u897F", "\u4E00\u4EBA\u9AD8\u7684\u62DB\u8D22\u732B"],
    ["\u770B\u5E97\u5341\u5206\u949F", "\u66FF\u4EB2\u621A\u770B\u5341\u5206\u949F\u5E97", "\u6B63\u5728\u6392\u961F\u7684\u4E24\u8F86\u65C5\u6E38\u5927\u5DF4"],
    ["\u62CD\u4E2A\u89C6\u9891", "\u5BA2\u4E32\u4E00\u4E0B\u81EA\u5DF1\u62CD\u7684\u77ED\u7247", "\u4E00\u672C\u88C5\u8BA2\u597D\u7684\u5267\u672C\u548C\u4E24\u5957\u6253\u6597\u62A4\u5177"],
    ["\u966A\u7EC3", "\u53BB\u697C\u4E0B\u7ED9\u5B69\u5B50\u5F53\u5341\u5206\u949F\u966A\u7EC3", "\u6574\u652F\u5C0F\u5B66\u4EE3\u8868\u961F"],
    ["\u4EE3\u4E70\u793C\u7269", "\u987A\u8DEF\u4E70\u4E2A\u793C\u7269", "\u5217\u7740\u4E8C\u5341\u591A\u4E2A\u6536\u8D27\u5730\u5740\u7684\u6E05\u5355"]
  ],
  sale: [
    ["\u79C1\u4EBA\u6559\u7EC3", "\u4E00\u8282\u5982\u4F55\u5728\u955C\u5934\u626B\u8FC7\u524D\u6574\u7406\u597D\u53D1\u578B\u7684\u8BFE", "\u5DF2\u7ECF\u6709\u6559\u7EC3\u6765\u95EE\u56E2\u8D2D\u4EF7\u4E86"],
    ["\u6709\u507F\u53EB\u65E9", "\u65E9\u4E0A\u51C6\u70B9\u628A\u4EBA\u62C9\u51FA\u88AB\u7A9D\u7684\u670D\u52A1", "\u62A5\u4EF7\u5355\u6700\u540E\u4E00\u680F\u8FD8\u8981\u53E6\u6536\u697C\u5C42\u8D39"],
    ["\u7403\u573A\u4EE3\u8DD1", "\u5E2E\u961F\u53CB\u5728\u5BB6\u957F\u8FD0\u52A8\u4F1A\u4E0A\u8DD1\u63A5\u529B\u7684\u670D\u52A1", "\u6821\u957F\u6253\u6765\u7535\u8BDD\u8BF4\u9700\u8981\u51FA\u793A\u6237\u53E3\u672C"],
    ["\u7AD9\u4F4D\u6307\u5357", "\u4E00\u672C\u5408\u5F71\u65F6\u600E\u6837\u7AD9\u5728\u6B63\u4E2D\u95F4\u7684\u5C0F\u518C\u5B50", "\u5C01\u9762\u4E0A\u4F5C\u8005\u88AB\u6324\u5728\u6700\u8FB9\u4E0A"],
    ["\u6218\u672F\u7B14\u8BB0", "\u4E00\u4EFD\u58F0\u79F0\u80FD\u770B\u61C2\u6559\u7EC3\u6BCF\u4E2A\u624B\u52BF\u7684\u56FE\u89E3", "\u7FFB\u5230\u6700\u540E\u4E00\u9875\uFF0C\u5199\u7684\u662F\u201C\u770B\u4E0D\u61C2\u5C31\u56DE\u9632\u201D"],
    ["\u4EE3\u5199\u68C0\u8BA8", "\u5E2E\u961F\u53CB\u628A\u9053\u6B49\u4FE1\u5199\u5230\u4E24\u5343\u5B57\u7684\u670D\u52A1", "\u7B2C\u4E00\u4EFD\u6837\u7A3F\u8FDE\u540D\u5B57\u90FD\u5FD8\u4E86\u6539"],
    ["\u72EC\u5BB6\u8DEF\u7EBF", "\u4E00\u5F20\u4ECE\u505C\u8F66\u573A\u7ED5\u8FC7\u6240\u6709\u8BB0\u8005\u7684\u8DEF\u7EBF\u56FE", "\u5356\u51FA\u53BB\u7684\u7B2C\u4E00\u5F20\u5C31\u5230\u4E86\u8BB0\u8005\u624B\u91CC"],
    ["\u79C1\u4EBA\u94C3\u58F0", "\u7528\u81EA\u5DF1\u7684\u58F0\u97F3\u5F55\u4E00\u6BB5\u53EB\u8D77\u5E8A\u7684\u670D\u52A1", "\u6F14\u793A\u7684\u65F6\u5019\u9694\u58C1\u623F\u95F4\u7684\u706F\u4EAE\u4E86"],
    ["\u7B7E\u540D\u9274\u5B9A", "\u4E00\u5802\u5206\u8FA8\u5047\u7B7E\u540D\u7684\u8BFE", "\u6837\u672C\u91CC\u552F\u4E00\u4E00\u4E2A\u771F\u7B7E\u540D\u662F\u961F\u533B\u5F00\u7684\u5047\u6761"],
    ["\u7C89\u4E1D\u798F\u5229", "\u4E00\u5F20\u53EF\u4EE5\u8DDF\u672C\u4EBA\u5171\u8FDB\u5348\u9910\u7684\u9910\u5238", "\u5C0F\u5B57\u5199\u7740\u4E24\u4E2A\u4EBA\u7684\u996D\u94B1\u90FD\u7531\u6301\u5238\u4EBA\u51FA"],
    ["\u5E78\u8FD0\u8349\u76AE", "\u4E00\u5C0F\u888B\u521A\u526A\u4E0B\u6765\u7684\u5E78\u8FD0\u8349\u76AE", "\u56ED\u4E01\u63A8\u6765\u4E00\u8F66\u540C\u6B3E"],
    ["\u79C1\u4EBA\u5B9A\u5236", "\u4E00\u6B21\u66FF\u961F\u53CB\u8D77\u7EF0\u53F7\u7684\u670D\u52A1", "\u4E0D\u6EE1\u610F\u53EF\u4EE5\u91CD\u8D77\uFF0C\u524D\u4E00\u4E2A\u7EF0\u53F7\u6982\u4E0D\u6536\u56DE"]
  ],
  rule: [
    ["\u9632\u6B62\u8FDF\u5230", "\u628A\u66F4\u8863\u5BA4\u7684\u949F\u62E8\u5FEB\u5341\u5206\u949F", "\u961F\u52A1\u8BF4\u90A3\u53EA\u949F\u672C\u6765\u5C31\u5FEB\u4E86\u5341\u4E94\u5206\u949F"],
    ["\u624B\u673A\u4FDD\u7BA1", "\u5403\u996D\u65F6\u6240\u6709\u624B\u673A\u4EA4\u7ED9\u7B2C\u4E00\u4E2A\u5403\u5B8C\u7684\u4EBA", "\u5E73\u65F6\u5403\u5F97\u6700\u5FEB\u7684\u95E8\u5C06\u5DF2\u7ECF\u5728\u70ED\u8EAB"],
    ["\u70B9\u6B4C\u6743", "\u8DD1\u5708\u7B2C\u4E00\u7684\u4EBA\u8D1F\u8D23\u9009\u5927\u5DF4\u4E0A\u7684\u97F3\u4E50", "\u97F3\u54CD\u5E08\u628A\u63D2\u5934\u62D4\u4E86"],
    ["\u96C6\u4F53\u51CF\u8D1F", "\u6240\u6709\u4EBA\u6309\u53D1\u91CF\u8F6E\u6D41\u5E26\u6D17\u53D1\u6C34", "\u6700\u5148\u4E3E\u624B\u7684\u662F\u4E2A\u961F\u52A1"],
    ["\u7701\u7535\u5EFA\u8BAE", "\u6BCF\u4E2A\u4EBA\u6D17\u6FA1\u65F6\u53EA\u80FD\u5531\u5B8C\u4E00\u9996\u6B4C", "\u961F\u91CC\u7A81\u7136\u5F00\u59CB\u6D41\u884C\u4E8C\u5341\u5206\u949F\u7684\u73B0\u573A\u7248"],
    ["\u5B89\u9759\u8BAD\u7EC3", "\u5348\u4F11\u65F6\u8C01\u5148\u8BF4\u8BDD\u8C01\u6536\u62FE\u66F4\u8863\u5BA4", "\u961F\u52A1\u5B66\u4F1A\u4E86\u56DB\u79CD\u9A82\u4EBA\u7684\u624B\u52BF"],
    ["\u516C\u5E73\u6392\u961F", "\u6BCF\u5929\u6309\u59D3\u6C0F\u7B14\u753B\u6392\u961F\u6253\u996D", "\u961F\u53CB\u4EEC\u5F00\u59CB\u5411\u95E8\u536B\u54A8\u8BE2\u6539\u540D\u624B\u7EED"],
    ["\u65B0\u961F\u89C4", "\u6BCF\u6B21\u6709\u4EBA\u8BF4\u201C\u6211\u6700\u540E\u8BF4\u4E00\u53E5\u201D\u5C31\u5F00\u59CB\u8BA1\u65F6", "\u5F00\u4F1A\u7684\u4EBA\u5168\u90FD\u770B\u5411\u4E86\u52A9\u6559"],
    ["\u4FDD\u5BC6\u539F\u5219", "\u6218\u672F\u4F1A\u4E0A\u53EA\u7528\u4EE3\u53F7\u79F0\u547C\u7403\u5458", "\u5341\u5206\u949F\u540E\u53EA\u6709\u8D1F\u8D23\u8D77\u4EE3\u53F7\u7684\u4EBA\u77E5\u9053\u8C01\u662F\u8C01"],
    ["\u8F6E\u503C\u770B\u95E8", "\u6700\u540E\u4E00\u4E2A\u8FDB\u66F4\u8863\u5BA4\u7684\u4EBA\u8D1F\u8D23\u5173\u706F", "\u8BAD\u7EC3\u7ED3\u675F\u534A\u5C0F\u65F6\u4E86\uFF0C\u95E8\u53E3\u8FD8\u7AD9\u7740\u4E09\u4E2A\u4EBA"],
    ["\u81EA\u52A9\u53D6\u9910", "\u7ED9\u6BCF\u4EFD\u751C\u70B9\u8D34\u4E0A\u540D\u5B57", "\u8D34\u7EB8\u88AB\u8C03\u6362\u4E86\u4E09\u6B21\uFF0C\u5E03\u4E01\u5DF2\u7ECF\u4E0D\u89C1\u4E86"],
    ["\u8F7B\u88C5\u4E0A\u9635", "\u5BA2\u573A\u6BCF\u4EBA\u53EA\u80FD\u5E26\u4E00\u53CC\u978B", "\u5668\u6750\u5458\u5728\u8D70\u5ECA\u91CC\u6392\u4E86\u5341\u4E8C\u53CC\u5199\u7740\u81EA\u5DF1\u540D\u5B57\u7684\u978B"]
  ],
  prop: [
    ["\u5931\u7269\u62DB\u9886", "\u5728\u66F4\u8863\u5BA4\u6361\u5230\u4E00\u53EA\u5199\u7740\u81EA\u5DF1\u540D\u5B57\u7684\u889C\u5B50", "\u4E0A\u9762\u8FD8\u7EE3\u7740\u201C\u5DE6\u811A\u201D\uFF0C\u504F\u504F\u662F\u53EA\u53F3\u811A\u889C"],
    ["\u7B7E\u9519\u5730\u65B9", "\u7ED9\u5C0F\u7403\u8FF7\u7B7E\u5B8C\u7403\u8863\uFF0C\u53C8\u53D1\u73B0\u4ED6\u9012\u8FC7\u6765\u4E00\u672C\u4F5C\u4E1A", "\u5BB6\u957F\u7B7E\u5B57\u680F\u5DF2\u7ECF\u7528\u94C5\u7B14\u753B\u4E86\u4E2A\u5708"],
    ["\u73B0\u573A\u6362\u4EBA", "\u5728\u7403\u8FF7\u5BC4\u6765\u7684\u9635\u578B\u56FE\u4E0A\u627E\u4E86\u4E24\u904D\u81EA\u5DF1\u7684\u540D\u5B57", "\u6700\u540E\u5728\u4E3B\u6559\u7EC3\u7684\u4F4D\u7F6E\u4E0A\u627E\u5230\u4E86"],
    ["\u4F53\u68C0\u62A5\u544A", "\u5728\u961F\u533B\u684C\u4E0A\u770B\u89C1\u4E00\u4EFD\u81EA\u5DF1\u7684\u4F53\u68C0\u62A5\u544A", "\u5EFA\u8BAE\u8FD0\u52A8\u9879\u76EE\u662F\u201C\u6BCF\u5468\u9002\u91CF\u8E22\u7403\u201D"],
    ["\u65B0\u54C1\u8BD5\u7A7F", "\u9886\u5230\u4E00\u53CC\u5370\u7740\u81EA\u5DF1\u540D\u5B57\u7684\u65B0\u7403\u978B", "\u5382\u5546\u628A\u978B\u7801\u548C\u80CC\u53F7\u586B\u53CD\u4E86"],
    ["\u83DC\u5355\u6539\u7248", "\u53D1\u73B0\u9910\u5385\u628A\u81EA\u5DF1\u7684\u540D\u5B57\u5199\u8FDB\u4E86\u83DC\u5355", "\u83DC\u540D\u540E\u9762\u6807\u7740\u201C\u4ECA\u65E5\u72B6\u6001\u4E00\u822C\uFF0C\u534A\u4EF7\u201D"],
    ["\u7167\u7247\u51FA\u9519", "\u6536\u5230\u4E86\u7403\u8FF7\u753B\u7684\u5168\u961F\u5408\u7167", "\u753B\u91CC\u4ED6\u7AD9\u4E86\u4E24\u6B21\uFF0C\u4E00\u6B21\u5728\u573A\u4E0A\uFF0C\u4E00\u6B21\u5728\u66FF\u8865\u5E2D\u4E0A\u751F\u6C14"],
    ["\u5047\u671F\u8BA1\u5212", "\u7FFB\u5F00\u9152\u5E97\u9001\u7684\u65C5\u6E38\u6307\u5357", "\u5FC5\u53BB\u666F\u70B9\u7684\u7B2C\u4E00\u9879\u5C31\u662F\u660E\u5929\u8981\u53BB\u7684\u7403\u573A"],
    ["\u62FC\u9519\u4E86", "\u53D1\u73B0\u81EA\u5DF1\u540D\u5B57\u88AB\u5370\u9519\u4E86\u4E00\u4E2A\u5B57", "\u8D1F\u8D23\u66F4\u6B63\u7684\u4EBA\u62FF\u7740\u9519\u7248\u7403\u8863\u627E\u4E86\u4ED6\u534A\u5929"],
    ["\u65E7\u62A5\u7EB8", "\u5728\u65E7\u62A5\u7EB8\u91CC\u770B\u89C1\u5BF9\u81EA\u5DF1\u7684\u9884\u6D4B", "\u6587\u7AE0\u7684\u4F5C\u8005\u575A\u4FE1\u4ED6\u6700\u540E\u4F1A\u53BB\u5F53\u88C1\u5224"],
    ["\u5929\u6C14\u9884\u62A5", "\u6536\u5230\u4E00\u6761\u672C\u5730\u7684\u66B4\u96E8\u9884\u8B66", "\u70B9\u5F00\u914D\u56FE\uFF0C\u662F\u4ED6\u4E0A\u6B21\u6ED1\u5012\u7684\u6BD4\u8D5B\u7167\u7247"],
    ["\u8BAD\u7EC3\u6253\u5361", "\u53D1\u73B0\u81EA\u5DF1\u7684\u8BAD\u7EC3\u8F6F\u4EF6\u628A\u4ECA\u5929\u8BB0\u6210\u4E86\u6563\u6B65", "\u63A8\u8350\u8DEF\u7EBF\u6B63\u597D\u7ECF\u8FC7\u5BF9\u624B\u7684\u7403\u95E8"]
  ]
}, answers = {
  match: ["\u6CA1\u95EE\u89C4\u5219\u5C31\u6324\u8FDB\u6765\uFF0C\u8BF4\u521A\u624D\u90A3\u5C40\u4E0D\u7B97\u3002", "\u9ED8\u9ED8\u638F\u51FA\u8BB0\u5206\u672C\uFF0C\u628A\u7B2C\u4E00\u5206\u5224\u7ED9\u4E86\u81EA\u5DF1\u3002", "\u5BA3\u5E03\u8FD9\u5C5E\u4E8E\u52A0\u7EC3\uFF0C\u5E94\u8BE5\u53E6\u7B97\u5956\u91D1\u3002", "\u627E\u6765\u7C89\u7B14\u753B\u4E86\u4E2A\u7981\u533A\uFF0C\u8981\u6C42\u91CD\u65B0\u5F00\u59CB\u3002", "\u7AD9\u5230\u65C1\u8FB9\u6536\u8D77\u4E86\u95E8\u7968\uFF0C\u7B2C\u4E00\u6392\u5FC5\u987B\u62FF\u996E\u6599\u6362\u3002", "\u638F\u51FA\u624B\u673A\u70B9\u5F00\u6162\u653E\uFF0C\u8981\u6C42\u67E5\u4E00\u4E0B\u6709\u6CA1\u6709\u72AF\u89C4\u3002", "\u63D0\u8BAE\u8F93\u4E86\u7684\u4EBA\u8D1F\u8D23\u6536\u62FE\u73B0\u573A\u3002", "\u4ECE\u80CC\u5305\u91CC\u6478\u51FA\u4E00\u53EA\u54E8\u5B50\uFF0C\u5BA3\u5E03\u81EA\u5DF1\u6267\u6CD5\u3002", "\u53EB\u6765\u4E86\u521A\u4E0B\u73ED\u7684\u961F\u53CB\uFF0C\u8BF4\u4ECA\u665A\u6709\u51B3\u8D5B\u3002", "\u4F38\u624B\u62E6\u4F4F\u56F4\u89C2\u7684\u4EBA\uFF0C\u4E3B\u52A8\u7ED9\u4ED6\u62C9\u8D77\u4E86\u8B66\u6212\u7EBF\u3002"],
  boast: ["\u8BF7\u518D\u8BF4\u4E00\u6B21\uFF0C\u6211\u521A\u624D\u5FD8\u6309\u5F55\u97F3\u4E86\u3002", "\u8FD9\u53E5\u80FD\u5199\u8FDB\u4F60\u7684\u5408\u540C\u5417\uFF1F", "\u8981\u4E0D\u7ED9\u4F60\u4E94\u5206\u949F\uFF0C\u73B0\u5728\u5C31\u8BD5\uFF1F", "\u6211\u5C31\u7231\u542C\u4F60\u8FD9\u4E48\u4E00\u672C\u6B63\u7ECF\u5730\u80E1\u8BF4\u3002", "\u4E0B\u6B21\u91C7\u8BBF\u80FD\u4E0D\u80FD\u4E5F\u8FD9\u4E48\u81EA\u4FE1\uFF1F", "\u6211\u6765\u7ED9\u4F60\u4F5C\u8BC1\u3002\u524D\u63D0\u662F\u522B\u8BA9\u6211\u7B7E\u5B57\u3002", "\u5927\u4F19\u90FD\u5728\uFF0C\u4F60\u8FD8\u6709\u6700\u540E\u4E00\u6B21\u4FEE\u6539\u7684\u673A\u4F1A\u3002", "\u8FD9\u4E2A\u6211\u5F97\u8DDF\u961F\u957F\u6838\u5B9E\u4E00\u4E0B\u3002", "\u6211\u4EEC\u8D4C\u74F6\u6C34\u5427\uFF0C\u6211\u5148\u9009\u4E0D\u4FE1\u3002", "\u7B49\u4F1A\u513F\uFF0C\u6211\u7ED9\u4F60\u627E\u4E2A\u89C2\u4F17\u591A\u7684\u5730\u65B9\u3002"],
  favors: ["\u4ED6\u8FDE\u7EC6\u8282\u90FD\u6CA1\u95EE\u5C31\u7B54\u5E94\u4E86\u3002", "\u4ED6\u60F3\u4E86\u534A\u5929\uFF0C\u53EA\u80AF\u5E2E\u4E00\u534A\u3002", "\u4ED6\u95EE\u80FD\u4E0D\u80FD\u7B97\u4F5C\u4ECA\u5929\u7684\u529B\u91CF\u8BAD\u7EC3\u3002", "\u4ED6\u95EE\u8FD9\u56DE\u80FD\u4E0D\u80FD\u7B97\u4E2A\u4EBA\u60C5\u3002", "\u4ED6\u72B9\u8C6B\u4E86\u4E00\u4E0B\uFF0C\u89C9\u5F97\u4E8B\u60C5\u6CA1\u90A3\u4E48\u7B80\u5355\u3002", "\u4ED6\u7B2C\u4E00\u53CD\u5E94\u662F\u770B\u4E86\u770B\u8868\u3002", "\u4ED6\u5148\u8981\u6C42\u628A\u201C\u5C0F\u4E8B\u201D\u4E24\u4E2A\u5B57\u5199\u4E0B\u6765\u3002", "\u4ED6\u95EE\u8FD8\u6709\u6CA1\u6709\u522B\u4EBA\u80FD\u4E00\u8D77\u5E2E\u5FD9\u3002", "\u4ED6\u7A7F\u5916\u5957\u7684\u624B\u505C\u4E86\u4E00\u4E0B\u3002", "\u4ED6\u521A\u70B9\u5934\u5C31\u540E\u6094\u4E86\u3002"],
  sale: ["\u6709\u5458\u5DE5\u4EF7\u5417\uFF1F", "\u8FD9\u4E8B\u513F\u7B97\u4E0D\u7B97\u4F60\u5728\u5916\u9762\u63A5\u7684\u7B2C\u4E8C\u4EFD\u5DE5\u4F5C\uFF1F", "\u6559\u7EC3\u77E5\u9053\u4F60\u5728\u5356\u8FD9\u4E2A\u5417\uFF1F", "\u80FD\u5F00\u53D1\u7968\u6211\u5C31\u8003\u8651\u3002", "\u6211\u80FD\u4E0D\u80FD\u7528\u98DF\u5802\u7684\u9910\u5238\u62B5\uFF1F", "\u4F60\u4EE5\u540E\u9000\u5F79\u4E86\u80AF\u5B9A\u997F\u4E0D\u6B7B\u3002", "\u6536\u94B1\u4E4B\u524D\u80FD\u4E0D\u80FD\u5148\u6F14\u793A\u4E00\u4E0B\uFF1F", "\u80FD\u8BD5\u7528\u5230\u8D5B\u5B63\u7ED3\u675F\u518D\u4ED8\u94B1\u5417\uFF1F", "\u4F60\u8FD9\u751F\u610F\u5230\u5E95\u662F\u8C01\u60F3\u51FA\u6765\u7684\uFF1F", "\u5148\u8BF4\u597D\uFF0C\u4E0D\u6EE1\u610F\u627E\u8C01\u9000\u94B1\uFF1F"],
  rule: ["\u6211\u6295\u53CD\u5BF9\u7968\uFF0C\u987A\u4FBF\u66FF\u660E\u5929\u7684\u6211\u4E5F\u6295\u4E00\u7968\u3002", "\u80FD\u4E0D\u80FD\u4ECE\u660E\u5E74\u5F00\u59CB\uFF1F", "\u6211\u8D5E\u6210\u3002\u4E0D\u8FC7\u4F60\u5F97\u5148\u8BD5\u4E00\u5468\u3002", "\u8FD9\u6761\u4F60\u6562\u5F53\u7740\u961F\u957F\u7684\u9762\u518D\u8BF4\u4E00\u904D\u5417\uFF1F", "\u542C\u7740\u50CF\u6709\u4EBA\u6628\u665A\u8F93\u4E86\u4E2A\u8D4C\u3002", "\u4F60\u6709\u672C\u4E8B\u628A\u5B83\u8D34\u5230\u95E8\u53E3\u53BB\u3002", "\u6211\u60F3\u5148\u770B\u770B\u662F\u8C01\u8D77\u8349\u7684\u3002", "\u4F60\u5148\u5199\u4E0B\u6765\uFF0C\u54B1\u4EEC\u5230\u65F6\u5019\u522B\u8D56\u8D26\u3002", "\u6211\u6765\u6536\u96C6\u610F\u89C1\u3002\u4F60\u5148\u53BB\u5916\u5934\u7B49\u3002", "\u8FD9\u6761\u7B97\u4E0D\u7B97\u53EA\u9488\u5BF9\u67D0\u4E2A\u4EBA\uFF1F"],
  prop: ["\u8FD9\u8981\u662F\u6211\uFF0C\u6211\u5C31\u628A\u5B83\u88F1\u8D77\u6765\u3002", "\u4F60\u8F6C\u8FC7\u53BB\u4E00\u4E0B\uFF0C\u6211\u5B9E\u5728\u618B\u4E0D\u4F4F\u4E86\u3002", "\u522B\u52A8\uFF0C\u6211\u5F97\u62CD\u4E0B\u6765\u53D1\u7ED9\u961F\u957F\u3002", "\u8981\u4E0D\u8981\u6211\u88C5\u4F5C\u6CA1\u770B\u89C1\uFF0C\u54B1\u4EEC\u91CD\u65B0\u6765\u4E00\u6B21\uFF1F", "\u4E0B\u6B21\u5F00\u4F1A\u6211\u77E5\u9053\u804A\u4EC0\u4E48\u4E86\u3002", "\u5343\u4E07\u522B\u8BA9\u8BB0\u8005\u770B\u89C1\u3002", "\u4F60\u786E\u5B9A\u8FD9\u4E8B\u513F\u8DDF\u52A9\u6559\u6CA1\u5173\u7CFB\uFF1F", "\u6211\u5411\u4F60\u4FDD\u8BC1\uFF0C\u53EA\u544A\u8BC9\u4E00\u4E2A\u4EBA\u3002", "\u8FD9\u4E8B\u4F60\u6253\u7B97\u600E\u4E48\u8DDF\u5BB6\u91CC\u89E3\u91CA\uFF1F", "\u5149\u9760\u6211\u8BF4\uFF0C\u961F\u91CC\u80AF\u5B9A\u6CA1\u4EBA\u4FE1\u3002"]
}, warm = [
  ["\u63D0\u524D\u7AD9\u8D77\u6765", "\u5728\u6BD4\u8D5B\u5F55\u50CF\u91CC\u627E\u5230\u4E00\u5E27\u753B\u9762\u3002\u7403\u8FD8\u6CA1\u5230\u4ED6\u811A\u4E0B\uFF0C\u66FF\u8865\u5E2D\u4E0A\u7684\u961F\u53CB\u5DF2\u7ECF\u7AD9\u8D77\u6765\u7B49\u7740\u5E86\u795D\u4E86\u3002", "\u4ED6\u6CA1\u8981\u8FDB\u7403\u96C6\u9526\uFF0C\u53EA\u628A\u8FD9\u4E00\u5E27\u5B58\u5728\u4E86\u624B\u673A\u91CC\u3002"],
  ["\u591A\u5370\u4E00\u5F20", "\u53D1\u73B0\u7403\u573A\u7684\u5DE5\u4F5C\u4EBA\u5458\u6BCF\u5929\u5077\u5077\u591A\u5370\u4E00\u5F20\u51FA\u573A\u540D\u5355\uFF0C\u4FBF\u53BB\u95EE\u4E86\u539F\u56E0\u3002", "\u95E8\u53E3\u5356\u6C34\u7684\u5927\u7237\u773C\u775B\u4E0D\u597D\u3002\u4E24\u5F20\u540D\u5355\u62FC\u5728\u4E00\u8D77\uFF0C\u624D\u591F\u4ED6\u628A\u5B57\u653E\u5927\u3002"],
  ["\u540C\u4E00\u5F20\u6905\u5B50", "\u53D1\u73B0\u66FF\u8865\u5E2D\u6362\u4E86\u65B0\u6905\u5B50\uFF0C\u6478\u4E86\u6478\u5E95\u4E0B\u90A3\u5F20\u5199\u7ED9\u540E\u6765\u4EBA\u7684\u7EB8\u6761\u3002", "\u961F\u52A1\u628A\u5B83\u79FB\u5230\u4E86\u65B0\u6905\u5B50\u5E95\u4E0B\u3002\u4E0A\u9762\u53EA\u6709\u4E94\u4E2A\u5B57\uFF0C\u978B\u5E26\u5148\u7CFB\u597D\u3002"],
  ["\u53EA\u542C\u4E00\u4E2A\u4EBA", "\u6BCF\u6B21\u8D5B\u540E\u90FD\u8981\u501F\u4E00\u4EFD\u5F55\u50CF\uFF0C\u7ED9\u773C\u775B\u4E0D\u597D\u7684\u7237\u7237\u5F55\u89E3\u8BF4\u3002", "\u6574\u6BB5\u89E3\u8BF4\u51E0\u4E4E\u4E0D\u63D0\u8DB3\u7403\u3002\u8001\u7237\u5B50\u8BF4\uFF0C\u7403\u53C8\u4E0D\u662F\u4ED6\u5B59\u5B50\u3002"],
  ["\u5F00\u95E8\u65F6\u95F4", "\u603B\u662F\u6700\u540E\u4E00\u4E2A\u79BB\u5F00\u7403\u573A\u3002\u6709\u4EBA\u95EE\u4ED6\u662F\u4E0D\u662F\u5728\u52A0\u7EC3\u3002", "\u539F\u6765\u4ED6\u5728\u7B49\u6700\u540E\u4E00\u73ED\u516C\u4EA4\u8F66\u3002\u5F00\u8F66\u7684\u662F\u4ED6\u7238\u3002"],
  ["\u4E00\u4E2A\u7A7A\u4F4D", "\u6BCF\u6B21\u7B7E\u5B8C\u540D\uFF0C\u603B\u4F1A\u591A\u5199\u4E00\u5F20\u585E\u7ED9\u8D1F\u8D23\u7EF4\u62A4\u79E9\u5E8F\u7684\u4FDD\u5B89\u3002", "\u4FDD\u5B89\u7684\u5C0F\u513F\u5B50\u4E5F\u6765\u8FC7\u51E0\u56DE\uFF0C\u6BCF\u6B21\u90FD\u88AB\u7238\u7238\u5B89\u6392\u5728\u961F\u5C3E\u3002"]
];
function quick(b, F, date) {
  let C = room(b, F, date), { D, rnd, P, ids, side, castScore, take: take2, remember: remember2, rel: rel2, name: N } = C;
  if (ids.length < 3) return null;
  let a = weight(ids.filter((i) => !D.briefs.some((v) => v.a === i)), (i) => castScore(i, "daily")) || weight(ids, (i) => castScore(i, "extra")), x = N(a), ego = P(a), pool2 = Object.keys(daily), styles2 = { match: ego.firm, boast: ego.direct, sale: ego.aim, rule: ego.duty, prop: 0, favors: ego.care }, mode = weight(pool2, (g) => rnd("short" + g) * 2.1 + Math.min(10, Math.max(...daily[g].map((v) => C.last("daily/" + v[0])))) * 5 + styles2[g] * 0.27 - D.briefs.filter((v) => v.mode === g).length * 3 - (D.briefs.at(-1)?.mode === g ? 5 : 0)), z = side(a, mode === "favors" ? "ally" : mode === "match" ? "rival" : "joker"), y = N(z), Z = P(z);
  if (D.briefs.at(-1)?.mode !== "game" && D.briefs.filter((v) => v.mode === "game").length < 3 && (rnd("game") < 0.21 || Math.max(...daily[mode].map((v) => C.last("daily/" + v[0]))) < 10)) return festival(C, a, z);
  let options = warm.filter(([s2], i) => C.last("daily/" + s2) >= 10 && (i !== 0 || b.inYear?.[a]?.g) && (i !== 2 || b.people[a]?.apps.includes(!1)));
  !D.warm && rnd("warm") < 0.052 && options.length && (mode = "warm", D.warm++);
  let [title, l1, l2] = take2(mode === "warm" ? options : daily[mode], "daily", (v) => v[0], 10);
  remember2("daily", title);
  let key3 = "brief/" + title, lines = [], effects2 = [], reaction = "", choice = [];
  if (mode === "warm") lines.push(x + l1, l2);
  else {
    let mix = Z.care + rel2(a, z) - Z.firm, replies = answers[mode], t = weight(replies.map((_, i) => i), (i) => rnd("retort" + i) * 1.5 + (i % 2 === 0 ? 1 : -1) * mix * 0.08 - Math.max(0, 5 - C.last("retort/" + mode + i)) * 2);
    remember2("retort", mode + t), reaction = replies[t], mode === "favors" ? (lines.push(x + "\u8BF7" + y + l1 + "\u3002", y + "\u542C\u5B8C\uFF0C\u5F80\u95E8\u53E3\u770B\u4E86\u4E00\u773C\u3002" + reaction, "\u5230\u4E86\u95E8\u53E3\uFF0C\u7B49\u7740\u4ED6\u7684\u662F" + l2 + "\u3002"), mix > 0 ? (lines.push(y + "\u8FD8\u662F\u5E2E\u4E86\u5FD9\u3002" + x + "\u6B20\u4E0B\u4E00\u4E2A\u4EBA\u60C5\u3002"), effects2.push([a, z, 1]), D.log.push({ type: "favor", y: F.y, debtor: a, creditor: z, what: title })) : (lines.push(y + "\u8F6C\u8EAB\u5C31\u8D70\u3002" + x + "\u53EA\u597D\u81EA\u5DF1\u6765\u3002"), mix < -1 && effects2.push([a, z, -1]))) : mode === "match" ? (lines.push(x + l1 + "\u3002" + y + reaction, l2 + "\u3002"), ego.firm > 0 && Z.firm > 0 && (lines.push("\u4E24\u4EBA\u5BF9\u8C01\u8D62\u4E86\u5404\u6267\u4E00\u8BCD\uFF0C\u56DE\u7A0B\u8DEF\u4E0A\u4E00\u53E5\u8BDD\u90FD\u6CA1\u8BF4\u3002"), effects2.push([a, z, -1]))) : mode === "rule" ? lines.push(x + "\u63D0\u8BAE\uFF0C" + l1 + "\u3002", say(z, reaction), l2 + "\u3002") : mode === "sale" ? lines.push(x + "\u6B63\u5411\u961F\u53CB\u63A8\u9500" + l1 + "\u3002", say(z, reaction), l2 + "\u3002") : mode === "boast" ? lines.push(x + "\u5F53\u7740\u5168\u961F\u7684\u9762\u8BF4\uFF0C" + l1 + "\u3002", say(z, reaction), l2 + "\u3002") : lines.push(x + l1 + "\u3002" + l2 + "\u3002", say(z, reaction));
  }
  let shape = mode + "/" + title + "/" + reaction, audit = { mode, a, z, shape, base: title };
  return D.briefs.push(audit), mark(C, key3, a, z), {
    a,
    b: mode === "warm" ? null : z,
    key: key3,
    family: "short",
    title,
    recall: "",
    lines,
    choices: choice,
    effects0: effects2,
    audit,
    fixture: F.clubs[F.team],
    stamp: "\u7B2C" + F.y + "\u5B63 \xB7 \u573A\u5916",
    date
  };
}
function produce(b, F, m, fixture, stamp2) {
  let C = room(b, F, m.date), { D } = C, o = b.pending;
  if (o) {
    b.pending = null;
    let v = o.family === "network" ? account(C, o) : o.family === "forecast" ? reveal(C, o, m) : o.family === "conflict" ? resolve(C, o, m) : settleIncident(C, o, m);
    return { follow: o.id, fixture, stamp: stamp2, date: m.date, ...v };
  }
  if (C.ids.length < 3 || m.kind !== "league" || m.r > 17) return;
  if (!D.calendar || D.calendar.year !== F.y) {
    let R = (tag) => draw([F.seed, F.team, F.y, "window", tag].join("/")), size = 5 + Math.floor(3 * R("busy")), slack = 17 - (size * 2 - 1), gaps = Array(size + 1).fill(0);
    for (let i = 0; i < slack; i++) gaps[Math.floor(R(i) * (size + 1))]++;
    let r = -1;
    D.calendar = { year: F.y, days: gaps.slice(0, -1).map((g) => r += 2 + g) }, D.calendar.days.at(-1) > 17 && (D.calendar.days = D.calendar.days.map((d) => d - 1));
  }
  if (!D.calendar.days.includes(m.r)) return;
  let invites = ["network", "visit"].filter((k) => !D.series.some((v) => ["network", "visit"].includes(v.base))), count = (k) => D.series.filter((s2) => s2.base === k || k === "conflict" && !["object", "visit", "network", "forecast"].includes(s2.base)).length, obligation = D.log.some((v) => v.type === "favor" && !v.spent && !v.called && C.ids.includes(v.creditor) && C.ids.includes(v.debtor)), available = ["conflict", "object", "forecast", ...invites].filter((k) => count(k) < (k === "conflict" ? 3 : k === "forecast" ? 1 : 2)), family = weight(available, (k) => C.rnd("start" + k) * 2.5 - count(k) * (k === "conflict" ? 1.2 : 2.2) - (D.lastFamily === k ? 2.5 : 0) + (k === "network" && obligation ? 1.4 : 0) - (k === "visit" && C.last("format/visit") < 3 ? 8 : 0)), e = family === "network" ? network(C, m) : family === "forecast" ? prediction(C, m) : family === "conflict" ? contest(C, m) : incident(C, m, family);
  if (C.remember("format", family), !!e)
    return D.lastFamily = e.family, b.leads.push(e.a), b.count++, { ...e, fixture, stamp: stamp2, date: m.date };
}
function direct(b, e, j, id2) {
  e.plan && (b.pending = { ...e.plan, id: id2, family: e.family, policy: e.options[j].code });
}
function prediction(C, m) {
  let { D, F, remember: remember2, side, rel: rel2, name: N, P, rnd, role } = C, fact = evidence(C, m);
  if (!fact) return;
  let a = fact.i, x = N(a), ally = !fact.who && rnd("stance") < 0.44, z = fact.who || side(a, ally ? "ally" : "rival"), y = N(z), A = P(a), Z = P(z), friend = rel2(a, z) > 0 || rel2(a, z) === 0 && ally, u = weight([F.assistant, F.chair, F.fan], (i) => rnd("speaker" + i) + P(i).direct * 0.2 + 0.14 * rel2(i, z)), j = F.jobs[u] + N(u), list3 = [];
  function add(id2, belief, setup2, line, cond = 1) {
    cond && list3.push({ id: id2, belief, setup: setup2, line });
  }
  let idle = !m.us.some((l) => l[0] === a);
  add("bench", "\u4E0B\u4E00\u573A\u8FDE\u4E00\u5206\u949F\u90FD\u8E22\u4E0D\u4E0A", "\u5728\u961F\u7FA4\u91CC\u53D1\u8D77\u4E86\u4E00\u6B21\u6295\u7968", "\u4F60\u628A\u7403\u978B\u501F\u6211\u4E00\u5929\u5427\u3002\u53CD\u6B63\u4F60\u4E5F\u7528\u4E0D\u4E0A\u3002", idle || fact.k === "promise"), add("return", "\u4E0B\u4E00\u573A\u4F1A\u91CD\u65B0\u4E0A\u573A", "\u7279\u610F\u66FF\u4ED6\u7559\u4E86\u4E00\u4EFD\u8D5B\u524D\u9910", "\u4F60\u90A3\u4EFD\u6211\u66FF\u4F60\u8BA2\u4E86\u3002\u5403\u5B8C\u4E0A\u573A\u3002", idle), add("finish", "\u4E0B\u4E00\u573A\u4F1A\u8FDB\u7403", "\u7ED9\u7403\u8FF7\u4F1A\u5199\u597D\u4E86\u4E00\u6BB5\u8FDB\u7403\u64AD\u62A5", "\u6211\u628A\u4F60\u540D\u5B57\u5F55\u597D\u4E86\u3002\u5230\u65F6\u5019\u53EF\u522B\u8BA9\u6211\u767D\u7B49\u3002", role(a) !== 0), add("zero", "\u4E0B\u4E00\u573A\u4E00\u4E2A\u7403\u4E5F\u8FDB\u4E0D\u4E86", "\u628A\u4ED6\u5E86\u795D\u8FDB\u7403\u7684\u52A8\u4F5C\u62CD\u4E0B\u6765\u505A\u6210\u4E86\u6162\u653E", "\u4E0D\u5982\u4ECA\u5929\u5148\u5E86\u795D\u5427\u3002\u4E0B\u56DE\u7528\u5F97\u4E0A\u8FD8\u4E0D\u77E5\u9053\u662F\u54EA\u5929\u3002", role(a) !== 0), add("pass", "\u4E0B\u4E00\u573A\u4F1A\u6709\u52A9\u653B", "\u63D0\u524D\u628A\u4E00\u6761\u611F\u8C22\u8BCD\u5199\u5728\u62A4\u817F\u677F\u4E0A", "\u4E0B\u4E00\u573A\u4F60\u7ED9\u6211\u5582\u7403\u3002\u6211\u4E07\u4E00\u6CA1\u5403\u7740\uFF0C\u4F60\u5C31\u6362\u4E2A\u4EBA\u5582\u3002", role(a) > 0), add("more", "\u4E0B\u4E00\u573A\u8FDB\u7403\u6570\u4F1A\u8D85\u8FC7" + y, "\u4ECE\u684C\u4E0A\u62FF\u8D70\u4E24\u679A\u7B79\u7801\uFF0C\u4E00\u4EBA\u5206\u4E86\u4E00\u679A", "\u4F60\u6562\u4E0D\u6562\u8DDF\u6211\u6BD4\u8FDB\u7403\uFF1F\u6211\u62BC\u4F60\u8D62\u3002", role(a) > 0 && role(z) > 0), add("better", "\u4E0B\u4E00\u573A\u8FDB\u7403\u6570\u4F1A\u5C11\u4E8E" + y, "\u628A\u81EA\u5DF1\u7684\u5C04\u95E8\u96C6\u9526\u63A8\u5230\u4E86\u4ED6\u9762\u524D", "\u4E0B\u573A\u6211\u8FDB\u7684\u7403\u8981\u662F\u6CA1\u8D85\u8FC7\u4F60\uFF0C\u6211\u81EA\u5DF1\u628A\u8FD9\u6BB5\u5220\u6389\u3002", role(a) > 0 && role(z) > 0), add("pair", "\u4E0B\u4E00\u573A\u80FD\u548C" + y + "\u4E00\u8D77\u51FA\u573A", "\u5728\u5E73\u677F\u4E0A\u6392\u51FA\u4E86\u4E00\u5957\u9635\u5BB9", "\u4F60\u5728\u8FD9\u513F\uFF0C\u6211\u5728\u8FD9\u513F\u3002\u6559\u7EC3\u4E0D\u8FD9\u4E48\u6392\uFF0C\u771F\u662F\u53EF\u60DC\u4E86\u6211\u8FD9\u5757\u5E73\u677F\u3002"), add("guard", "\u4E0B\u4E00\u573A\u4F1A\u51FA\u573A\u4E14\u7403\u961F\u80FD\u96F6\u5C01", "\u8DDF\u7403\u8FF7\u4F1A\u9884\u8BA2\u4E86\u4E00\u5757\u96F6\u5C01\u7EAA\u5FF5\u724C", "\u6211\u8BA2\u7684\u65F6\u5019\u6CA1\u523B\u65E5\u671F\u3002\u4F60\u4E89\u53D6\u522B\u8BA9\u6211\u7B49\u5230\u4E0B\u8D5B\u5B63\u3002", role(a) === 0), add("win", "\u4E0B\u4E00\u573A\u4F1A\u4E0A\u573A\uFF0C\u7403\u961F\u4E5F\u4F1A\u8D62", "\u628A\u4ED6\u5217\u4E3A\u7403\u961F\u7684\u5FC5\u80DC\u6761\u4EF6", "\u6211\u7FFB\u5B8C\u5F55\u50CF\u4E86\u3002\u54B1\u4EEC\u73B0\u5728\u7F3A\u7684\u5C31\u662F\u4F60\u3002"), add("scoreline", "\u4F1A\u5728\u7403\u961F\u8FDB\u4E24\u4E2A\u7403\u4EE5\u4E0A\u7684\u6BD4\u8D5B\u91CC\u51FA\u573A", "\u4ECE\u961F\u52A1\u90A3\u91CC\u62FF\u4E86\u4E24\u5F20\u8FDB\u7403\u5956\u52B1\u5238", "\u4E0B\u573A\u54B1\u4EEC\u8D77\u7801\u8FDB\u4FE9\uFF0C\u573A\u4E0A\u80AF\u5B9A\u6709\u4F60\u3002\u522B\u8F9C\u8D1F\u6211\u8FD9\u4E24\u5F20\u5238\u3002"), add("lose", "\u5C31\u7B97\u4E0A\u573A\u4E5F\u5E2E\u4E0D\u4E86\u7403\u961F\u53D6\u80DC", "\u628A\u4E0B\u573A\u6BD4\u8D5B\u5212\u8FDB\u4E86\u81EA\u5DF1\u7684\u4F11\u5047\u65E5\u5386", "\u4F60\u4E0A\u4E0D\u4E0A\u90FD\u4E00\u6837\u3002\u4E0B\u4E00\u573A\u8D62\u4E0D\u4E86\u3002", !friend), add("tie", "\u4E0B\u573A\u8981\u8E22\u6210\u5E73\u5C40", "\u4ECE\u5305\u91CC\u638F\u51FA\u4E00\u4EF6\u5370\u7740\u96F6\u6BD4\u96F6\u7684\u7403\u8863", "\u4E0B\u573A\u54B1\u4EEC\u4E5D\u5341\u5206\u949F\u8E22\u5B8C\u662F\u5E73\u5C40\u3002\u4F60\u4E0D\u4FE1\u5C31\u8BA9\u4ED6\u4EEC\u8BB0\u4E0B\u6765\u3002", m.g[0] === m.g[1]), add("safe", "\u4E0B\u573A\u4F1A\u8DDF\u7403\u961F\u4E00\u8D77\u96F6\u5C01\u5BF9\u624B", "\u7ED9\u81EA\u5DF1\u7684\u7403\u978B\u8D34\u4E86\u4E24\u9053\u5C01\u6761", "\u4E0B\u56DE\u54B1\u4EEC\u4E00\u4E2A\u90FD\u4E0D\u4F1A\u4E22\uFF0C\u4F60\u4E5F\u5F97\u5728\u573A\u4E0A\u51FA\u4EFD\u529B\u3002", role(a) === 1), add("pairgoal", "\u4F1A\u548C" + y + "\u4E00\u8D77\u4E3A\u8FDB\u7403\u51FA\u529B\uFF0C\u4E24\u4EBA\u90FD\u5F97\u6709\u8FDB\u7403\u6216\u52A9\u653B", "\u628A\u4E24\u4E2A\u4EBA\u7684\u7403\u661F\u5361\u7C98\u5230\u4E86\u4E00\u8D77", "\u4E0B\u573A\u54B1\u4FE9\u90FD\u5F97\u6709\u8FDB\u7403\u6216\u8005\u52A9\u653B\u3002\u8FD9\u4E1C\u897F\u5206\u5F00\u5C31\u4E0D\u7075\u4E86\u3002", role(a) > 0 && role(z) > 0);
  let t = weight(list3, (v) => rnd("bet" + v.id) * 2.2 + Math.min(C.last("bet/" + v.id), 10) * 4 + (friend === !["bench", "zero", "better"].includes(v.id) ? 0.8 : 0) + (idle && ["return", "bench"].includes(v.id) ? 0.9 : 0));
  remember2("bet", t.id);
  let lines = [y + t.setup + "\u3002", say(z, t.line)], label2 = (t.id === "lose" ? "\u4E0B\u4E00\u573A\u5C31\u7B97" + x + "\u4E0A\u573A\u6211\u4EEC\u4E5F\u8D62\u4E0D\u4E86" : t.id === "tie" ? "\u4E0B\u573A\u4E5D\u5341\u5206\u949F\u662F\u5E73\u5C40" : x + t.belief) + "\u3002", issues = [
    ["broadcast", "\u60F3\u628A\u8FD9\u6761\u9884\u6D4B\u53D1\u7ED9\u7403\u8FF7\u3002", P(u).aim * 0.32 + Z.direct * 0.21],
    ["edit", "\u60F3\u628A\u5B83\u5199\u8FDB\u8D5B\u524D\u4E13\u9898\uFF0C\u6807\u9898\u5DF2\u7ECF\u5199\u6210\u4E86\u201C\u6559\u7EC3\u7684\u51B3\u5B9A\u201D\u3002", P(u).direct * 0.32 - P(u).care * 0.15],
    ["agent", "\u628A\u8FD9\u4E8B\u544A\u8BC9\u4E86" + x + "\u3002" + x + "\u62C5\u5FC3\u8FD9\u4F1A\u5F71\u54CD\u4F60\u9009\u4EBA\u3002", A.firm * 0.36 - P(u).direct * 0.2],
    ["cabinet", "\u63D0\u8BAE\u628A\u8FD9\u53E5\u8BDD\u5C01\u8FDB\u67DC\u5B50\uFF0C\u4E0B\u573A\u8E22\u5B8C\u518D\u62FF\u51FA\u6765\u3002", P(u).care * 0.36 + Z.duty * 0.16]
  ], [mode, incident2] = weight(issues, ([k, , t2]) => rnd("issue" + k) * 1.7 + t2 + Math.min(C.last("trial/" + k), 4));
  remember2("trial", mode), lines.push(j + "\u8BB0\u4E0B\u4E86" + y + "\u7684\u9884\u6D4B\u3002\u201C" + label2 + "\u201D" + incident2.replace(/^想|^提议|^把/, (s2) => N(u) + s2));
  let options = [], option = (...args) => options.push(move(...args));
  mode === "edit" ? option("correct", "\u628A\u6807\u9898\u6539\u6210\u201C" + y + "\u7684\u9884\u6D4B\u201D\uFF0C\u8981\u6C42\u7F72\u540D", "\u4F60\u5212\u6389\u4E86\u81EA\u5DF1\u7684\u540D\u5B57\u3002\u613F\u4E0D\u613F\u610F\u516C\u5F00\uFF0C\u7531" + y + "\u7B7E\u5B57\u3002") : mode === "agent" ? option("witness", "\u8BA9\u4E24\u4E2A\u4EBA\u5F53\u9762\u8BF4\u6E05\uFF0C\u7981\u6B62\u62FF\u5B83\u5E72\u6D89\u6392\u5175\u5E03\u9635", x + "\u548C" + y + "\u77E5\u9053\u4E86\u4F60\u7684\u6001\u5EA6\u3002" + j + "\u4FDD\u7559\u4E86\u539F\u8BDD\u3002") : mode === "broadcast" ? option("authorize", "\u4E24\u4EBA\u90FD\u540C\u610F\u624D\u516C\u5F00\uFF0C\u6CE8\u660E\u4E0E\u6559\u7EC3\u65E0\u5173", "\u8981\u6536\u9F50\u4E24\u4E2A\u4EBA\u7684\u7B7E\u540D\u624D\u80FD\u53D1\uFF0C\u5C11\u4E00\u4E2A\u5C31\u53EA\u5728\u961F\u5185\u6838\u5BF9\u3002") : option("seal", "\u5C01\u597D\uFF0C\u7B49\u4E0B\u4E00\u573A\u7ED3\u675F\u518D\u770B", N(u) + "\u5728\u5C01\u53E3\u5904\u7B7E\u5B57\u3002\u4E0B\u4E00\u573A\u8D5B\u540E\u5F53\u7740\u4E24\u4EBA\u62C6\u5F00\u3002"), rnd("voiceAlt") < 0.57 ? option("right", "\u7ED9" + x + "\u56DE\u5E94\u7684\u6743\u5229\uFF0C\u8BA9\u4ED6\u4E5F\u9884\u6D4B\u4E00\u6B21", "\u4F60\u53EA\u7ED9\u5F53\u4E8B\u4EBA\u770B\u3002" + x + "\u5728\u80CC\u9762\u5199\u4E86\u81EA\u5DF1\u7684\u5224\u65AD\u3002\u201C\u6211\u62BC\u4ED6" + (A.firm > 0 || !friend ? "\u731C\u9519" : "\u731C\u5BF9") + "\u3002\u201D") : option("private", "\u8BA9" + y + "\u79C1\u4E0B\u5BF9\u672C\u4EBA\u8D1F\u8D23\uFF0C\u8C22\u7EDD\u5916\u4F20", "\u4F60\u8BA9" + y + "\u628A\u8FD9\u53E5\u8BDD\u5199\u7ED9" + x + "\uFF0C\u8D5B\u540E\u4E24\u4E2A\u4EBA\u81EA\u5DF1\u5BF9\u3002"), rnd("flip") < 0.5 && options.reverse();
  let shape = ["forecast", t.id, mode].join("/"), arc = { a, z, base: "forecast", mode, shape, fact: fact.k, official: u };
  if (D.series.push(arc), remember2("lead", fact.k), mark(C, shape, a, z), fact.k === "grudge") for (let r of D.log) r.loser === a && r.winner === z && (r.spent = !0);
  return {
    a,
    b: z,
    family: "forecast",
    title: { scoreline: "\u591A\u9886\u4E86\u4E24\u5F20\u5238", lose: "\u63D0\u524D\u653E\u5047", tie: "\u7403\u8863\u6709\u9884\u8A00\u529F\u80FD", safe: "\u5C01\u6761\u7075\u4E0D\u7075", pairgoal: "\u4E0D\u80FD\u5206\u5F00\u7684\u4E24\u5F20\u5361", bench: "\u7403\u978B\u80FD\u4E0D\u80FD\u5916\u501F", return: "\u591A\u8BA2\u7684\u90A3\u4EFD\u996D", finish: "\u63D0\u524D\u5F55\u597D\u7684\u8FDB\u7403\u64AD\u62A5", zero: "\u63D0\u524D\u5E86\u795D", pass: "\u62A4\u817F\u677F\u4E0A\u7684\u8C22\u8BCD", more: "\u6211\u62BC\u4F60\u8D62", better: "\u96C6\u9526\u7559\u4E0D\u7559", pair: "\u5E73\u677F\u4E0A\u7684\u9996\u53D1", guard: "\u7A7A\u7740\u65E5\u671F\u7684\u5956\u724C", win: "\u6240\u8C13\u5FC5\u80DC\u6761\u4EF6" }[t.id],
    key: shape,
    lines,
    recall: fact.text,
    choices: options,
    participants: [u],
    later: !0,
    audit: arc,
    plan: { a, z, official: u, mode, bet: t.id, against: A.firm > 0 || !friend, label: label2, shape }
  };
}
function reveal(C, o, m) {
  let { name: N, rel: rel2, P, rnd, D, F } = C, { a, z, official: u, policy: k, bet: t } = o, x = N(a), y = N(z), w = N(u), left = m.us.find((l) => l[0] === a), right = m.us.find((l) => l[0] === z), [gf, ga] = m.g, g = left?.[1] || 0, n = right?.[1] || 0, won = gf > ga || gf === ga && m.pen === F.team, correct = !!{ scoreline: left && gf >= 2, lose: !won, tie: gf === ga, safe: left && !ga, pairgoal: (g || left?.[2]) && (n || right?.[2]), bench: !left, return: left, finish: g, zero: !g, pass: left?.[2], more: g > n, better: g < n, pair: left && right, guard: left && !ga, win: left && won }[t], lines = [], path = [o.mode, k], effects2 = [], chances = [], test = (i, r, p) => {
    let odds = bound(p + rel2(i, r) * 0.1 + P(i).direct * 0.055), yes = rnd("speak" + o.id + i) < odds;
    return chances.push([i, Math.round(odds * 100), yes]), yes;
  }, known = k === "correct" ? test(z, F.coach, 0.62) : k === "authorize" ? test(z, a, 0.68) && test(a, z, 0.59) : !1, supervised = k === "witness", mediated = supervised && test(z, F.coach, 0.65 + rel2(z, a) * 0.08), leaked = !known && !mediated && k !== "seal" && k !== "right" && P(z).direct > 0 && test(z, u, 0.12 - P(z).duty * 0.05), publicClaim = leaked || known;
  path.push(leaked ? "leak" : known ? "public" : "private"), supervised ? mediated ? (lines.push(y + "\u5F53\u9762\u786E\u8BA4\uFF0C\u9884\u6D4B\u53EA\u662F\u81EA\u5DF1\u7684\u731C\u6D4B\uFF0C\u6CA1\u8DDF\u6559\u7EC3\u6253\u8FC7\u62DB\u547C\u3002" + x + "\u8BF7\u4ED6\u4E0B\u6B21\u5148\u6765\u95EE\u81EA\u5DF1\u3002"), effects2.push([a, F.coach, 1]), path.push("settled")) : (lines.push(y + "\u5F53\u7740\u6559\u7EC3\u7684\u9762\u4E0D\u80AF\u91CD\u590D\u539F\u8BDD\u3002" + w + "\u628A\u8BB0\u5F55\u9012\u7ED9\u4E86" + x + "\u3002"), P(z).firm > 0 && effects2.push([z, F.coach, -1]), path.push("resisted")) : k === "private" && !leaked && (rel2(a, z) < 0 || P(a).firm > 1 ? (lines.push(x + "\u628A\u7EB8\u6761\u539F\u5C01\u4E0D\u52A8\u9000\u4E86\u56DE\u6765\u3002\u4ED6\u4E0D\u559C\u6B22\u522B\u4EBA\u62FF\u81EA\u5DF1\u7684\u8868\u73B0\u6253\u8D4C\u3002"), effects2.push([a, z, -1]), path.push("rejected")) : (lines.push("\u4E24\u4EBA\u627E\u4E86\u4E2A\u6CA1\u4EBA\u7684\u5730\u65B9\uFF0C\u628A\u539F\u8BDD\u5BF9\u4E86\u4E00\u904D\u3002"), path.push("kept"))), leaked ? (lines.push(y + "\u81EA\u5DF1\u628A\u539F\u8BDD\u8BF4\u6F0F\u4E86\u3002\u7403\u8FF7\u5728\u6563\u573A\u7684\u901A\u9053\u53E3\u7B49\u7740\u542C\u4E0B\u6587\u3002"), effects2.push([z, F.coach, -1])) : known ? lines.push("\u8D5B\u524D\u83B7\u51C6\u516C\u5F00\u7684\u90A3\u6761\u9884\u6D4B\u88AB\u7403\u8FF7\u4E3E\u5230\u4E86\u770B\u53F0\u4E0A\u3002") : k === "seal" ? lines.push(w + "\u5F53\u7740\u4E24\u4EBA\u7684\u9762\u62C6\u5F00\u4E86\u4FE1\u5C01\u3002") : (k === "correct" || k === "authorize") && lines.push(k === "correct" ? y + "\u6CA1\u6562\u7F72\u540D\uFF0C\u4E13\u9898\u64A4\u4E0B\u4E86\u3002" : "\u7B7E\u540D\u6CA1\u6536\u9F50\u3002\u53EA\u6709\u5F53\u4E8B\u4EBA\u77E5\u9053\u8FD9\u6761\u9884\u6D4B\u3002");
  let status = t === "tie" ? "\u4E5D\u5341\u5206\u949F\u7ED3\u675F\uFF0C\u6BD4\u5206\u662F" + gf + "\u6BD4" + ga : left ? x + "\u4E0A\u573A\u4E86" + (["finish", "zero", "more", "better", "pairgoal"].includes(t) ? "\uFF0C\u8FDB\u4E86" + g + "\u7403" + (t === "pairgoal" ? "\uFF0C\u52A9\u653B" + left[2] + "\u6B21" : "") : t === "pass" ? "\uFF0C\u6709" + left[2] + "\u6B21\u52A9\u653B" : "") : x + "\u6CA1\u6709\u51FA\u573A";
  lines.push(status + (["pair", "more", "better", "pairgoal"].includes(t) ? "\uFF0C" + y + (right ? "\u51FA\u573A" + (t === "pair" ? "" : "\u8FDB\u4E86" + n + "\u7403" + (t === "pairgoal" ? "\uFF0C\u52A9\u653B" + right[2] + "\u6B21" : "")) : "\u6CA1\u4E0A") : "") + "\u3002" + (["win", "lose"].includes(t) && gf === ga && m.pen != null ? "\u70B9\u7403\u5927\u6218" + (won ? "\u8D62\u4E86\u3002" : "\u8F93\u4E86\u3002") : "") + y + (correct ? "\u731C\u4E2D\u4E86\u3002" : "\u731C\u9519\u4E86\u3002")), path.push(correct ? "hit" : "miss"), k === "right" && lines.push("\u7FFB\u5230\u80CC\u9762\uFF0C" + x + (correct === o.against ? "\u8F93\u4E86\u8FD9\u6B21\u5224\u65AD\u3002" : "\u53CD\u5012\u62BC\u4E2D\u4E86\u3002"));
  let barbs = {
    scoreline: ["\u5238\u5462\uFF1F\u6211\u66FF\u7403\u961F\u4FDD\u7BA1\uFF0C\u5148\u66FF\u81EA\u5DF1\u9886\u4E00\u5F20\u3002", "\u4E00\u5F20\u80FD\u9000\u5417\uFF1F\u4E24\u5F20\u90FD\u9000\u5462\uFF1F"],
    lose: ["\u4F60\u5C31\u90A3\u4E48\u60F3\u8D62\u8FD9\u4E2A\u8D4C\uFF1F", "\u53EF\u60DC\u3002\u4F60\u8FD9\u5047\u5F97\u6539\u6210\u5E86\u529F\u5BB4\u4E86\u3002"],
    tie: ["\u7403\u8863\u501F\u6211\uFF0C\u6211\u60F3\u770B\u770B\u660E\u5929\u51E0\u70B9\u4E0B\u96E8\u3002", "\u6D17\u4E00\u4E0B\u5427\uFF0C\u8FD9\u4EF6\u8863\u670D\u6709\u70B9\u4E0D\u51C6\u3002"],
    safe: ["\u4E0B\u573A\u6362\u80F6\u5E26\uFF0C\u522B\u6D6A\u8D39\u978B\u3002", "\u978B\u4F60\u5C01\u4F4F\u4E86\u3002\u7403\u95E8\u5462\uFF1F"],
    pairgoal: ["\u5148\u8BF4\u597D\uFF0C\u65B0\u5361\u5356\u7684\u94B1\u4E94\u4E94\u5206\u3002", "\u62FF\u5439\u98CE\u673A\u6765\u3002\u54B1\u4EEC\u8FD8\u662F\u62C6\u5F00\u5355\u5356\u5427\u3002"],
    bench: ["\u6211\u6CA1\u4E0A\u573A\uFF0C\u53EF\u6211\u5F97\u7528\u978B\u8D70\u56DE\u53BB\u3002", "\u6211\u53EA\u5E26\u4E86\u4E00\u53CC\u978B\uFF0C\u4F60\u5F97\u7A7A\u7740\u811A\u56DE\u53BB\u4E86\u3002"],
    return: ["\u4E0B\u56DE\u518D\u70B9\uFF0C\u66FF\u6211\u52A0\u4E2A\u86CB\u3002", "\u996D\u5012\u662F\u6CA1\u6D6A\u8D39\u3002\u66FF\u8865\u5E2D\u4E0A\u6211\u4E00\u4E2A\u4EBA\u5403\u5B8C\u7684\u3002"],
    finish: ["\u5F55\u5F97\u633A\u597D\u3002\u6211\u5988\u60F3\u62FF\u8FD9\u6BB5\u5F53\u6765\u7535\u94C3\u58F0\u3002", "\u5148\u522B\u5220\u3002\u5F55\u97F3\u603B\u6CA1\u6709\u4FDD\u8D28\u671F\u5427\uFF1F"],
    zero: ["\u884C\uFF0C\u521A\u624D\u90A3\u6BB5\u7B97\u6211\u8FD9\u4E2A\u793C\u62DC\u552F\u4E00\u7684\u5E86\u795D\u3002", "\u5E86\u795D\u52A8\u4F5C\u6362\u4E86\u3002\u521A\u624D\u90A3\u4E00\u7248\uFF0C\u662F\u4E13\u95E8\u505A\u7ED9\u4F60\u770B\u7684\u3002"],
    pass: ["\u8C22\u8BCD\u4E0A\u7684\u5B57\u5199\u5927\u70B9\uFF0C\u6211\u9694\u8FD9\u4E48\u8FDC\u770B\u4E0D\u6E05\u3002", "\u4F60\u5148\u522B\u64E6\u3002\u5199\u5728\u62A4\u817F\u677F\u4E0A\u603B\u6BD4\u5199\u5728\u51B0\u5757\u4E0A\u597D\u3002"],
    more: ["\u4F60\u62BC\u6211\u8D62\uFF0C\u4F60\u8FD8\u771F\u8D62\u4E86\u3002\u6211\u7B97\u534A\u4E2A\u5E84\u5BB6\u5417\uFF1F", "\u7B79\u7801\u5148\u6536\u597D\u3002\u54B1\u4EEC\u4FE9\u8FD9\u7B97\u8C01\u8D54\u8C01\uFF1F"],
    better: ["\u884C\uFF0C\u89C6\u9891\u7559\u4E0B\u3002\u6211\u60F3\u770B\u770B\u4F60\u5230\u5E95\u526A\u6389\u4E86\u591A\u5C11\u811A\u3002", "\u8BF4\u597D\u8981\u5220\u3002\u522B\u5FD8\u4E86\u6E05\u7A7A\u56DE\u6536\u7AD9\u3002"],
    pair: ["\u731C\u4E2D\u6211\u4EEC\u90FD\u4E0A\u4E86\u3002\u81F3\u4E8E\u662F\u4E0D\u662F\u7167\u4F60\u6392\u7684\uFF0C\u5148\u522B\u95EE\u3002", "\u5E73\u677F\u8FD8\u5728\u5417\uFF1F\u4F60\u53BB\u8BBE\u7F6E\u91CC\u627E\u627E\u6709\u6CA1\u6709\u6062\u590D\u51FA\u5382\u3002"],
    guard: ["\u65E5\u671F\u80FD\u523B\u4E86\u3002\u8BB0\u5F97\u5148\u770B\u597D\u4ECA\u5929\u51E0\u53F7\u3002", "\u5148\u522B\u523B\u3002\u4F60\u8BF4\u5F97\u5BF9\uFF0C\u7559\u767D\u4E5F\u597D\u770B\u3002"],
    win: ["\u6211\u4E0A\u573A\uFF0C\u7403\u961F\u4E5F\u8D62\u4E86\uFF1F\u90A3\u4F60\u66FF\u6211\u8DDF\u6559\u7EC3\u8BF4\u8BF4\u8F6E\u4F11\u7684\u4E8B\u3002", "\u4F60\u518D\u7FFB\u7FFB\u5F55\u50CF\uFF0C\u54B1\u4EEC\u53EF\u80FD\u8FD8\u7F3A\u70B9\u522B\u7684\u3002"]
  }, harsh = ["bench", "zero", "better", "lose"].includes(t), shaky = rel2(a, z) < 0 && P(a).firm > 0;
  if (path.includes("rejected") ? lines.push(y + "\u628A\u90A3\u5F20\u7EB8\u6298\u8D77\u6765\uFF0C\u6CA1\u518D\u8FFD\u95EE\u3002") : shaky && harsh && correct ? (lines.push(say(a, "\u62FF\u6211\u7684\u51FA\u573A\u548C\u8FDB\u7403\u5F53\u7B11\u8BDD\uFF0C\u8FD9\u56DE\u4F60\u6EE1\u610F\u4E86\uFF1F")), effects2.push([a, z, -1]), path.push("offended")) : (lines.push(say(a, barbs[t][correct ? 0 : 1])), path.push("reply"), !harsh && correct && effects2.push([a, z, 1]), harsh && !correct && publicClaim && P(z).firm > 0 && effects2.push([z, a, -1])), !correct && publicClaim) {
    let retort = C.take([["\u7403\u8FF7\u4F1A\u628A\u539F\u8BDD\u5370\u5728\u4E86\u4E0B\u4E00\u671F\u7684\u7ADE\u731C\u5238\u80CC\u9762\uFF0C\u6807\u9898\u662F\u201C\u4E0A\u671F\u9519\u8BEF\u793A\u8303\u201D\u3002"], ["\u6563\u573A\u524D\u6709\u4EBA\u4E3E\u4E86\u5757\u7EB8\u677F\u3002\u201C\u9EBB\u70E6\u4F60\u9884\u6D4B\u4E00\u4E0B\u6211\u4EEC\u7684\u5BF9\u624B\u80FD\u593A\u51A0\u3002\u201D"], ["\u7403\u8FF7\u4F1A\u7ED9\u4ED6\u5BC4\u6765\u4E00\u652F\u80FD\u64E6\u6389\u7684\u7B14\u3002"], ["\u4FF1\u4E50\u90E8\u5B98\u53F7\u7F6E\u9876\u4E86\u4E00\u6761\u7559\u8A00\u3002\u201C\u4E0B\u6B21\u4EC0\u4E48\u65F6\u5019\u731C\uFF1F\u6211\u51C6\u5907\u53CD\u7740\u586B\u3002\u201D"], ["\u4E3B\u6301\u4EBA\u9012\u6765\u8BDD\u7B52\u3002\u201C\u8BF7\u95EE\u60A8\u8FD8\u770B\u597D\u54EA\u652F\u7403\u961F\uFF1F\u66FF\u4ED6\u4EEC\u95EE\u7684\u3002\u201D"]], "laugh", (v) => v[0], 5)[0];
    C.remember("laugh", retort), lines.push(retort);
  }
  return { lines, text: lines.map((v) => typeof v == "string" ? v : N(v.id) + "\uFF1A\u201C" + v.text + "\u201D").join(" "), path, effects: effects2, chances };
}
var jobs = [
  ["\u7403\u8FF7\u89C1\u9762\u4F1A", "\u66FF\u7403\u961F\u53BB\u7403\u8FF7\u89C1\u9762\u4F1A\u7B7E\u540D", "\u7B7E\u5230\u6700\u540E\uFF0C\u8FDE\u684C\u5E03\u90FD\u88AB\u62FF\u53BB\u62CD\u5356\u4E86\u3002"],
  ["\u88C1\u5224\u57F9\u8BAD", "\u7ED9\u65B0\u88C1\u5224\u793A\u8303\u4EC0\u4E48\u53EB\u5047\u6454", "\u4ED6\u8FD8\u6CA1\u5F00\u59CB\u5012\uFF0C\u524D\u6392\u5C31\u9F50\u5237\u5237\u4EAE\u4E86\u9EC4\u724C\u3002"],
  ["\u8BD5\u5403", "\u66FF\u5168\u961F\u8BD5\u5403\u8FD0\u52A8\u9910", "\u4ED6\u4EA4\u56DE\u6765\u4E00\u5F20\u95EE\u5377\u3002\u6BCF\u4E00\u680F\u90FD\u586B\u4E86\u201C\u518D\u6765\u70B9\u76D0\u201D\u3002"],
  ["\u535A\u7269\u9986", "\u5230\u4FF1\u4E50\u90E8\u5C55\u9986\u5F53\u8BB2\u89E3\u5458", "\u8BB2\u5230\u81EA\u5DF1\u7684\u7167\u7247\u65F6\uFF0C\u4ED6\u8BA9\u53C2\u89C2\u56E2\u81EA\u7531\u6D3B\u52A8\u4E86\u4E8C\u5341\u5206\u949F\u3002"],
  ["\u8D5E\u52A9\u5546\u76F4\u64AD", "\u53BB\u76F4\u64AD\u95F4\u5356\u7403\u961F\u5468\u8FB9", "\u5356\u5F97\u6700\u5FEB\u7684\u662F\u90A3\u5957\u636E\u8BF4\u80FD\u8BA9\u6559\u7EC3\u95ED\u5634\u7684\u6218\u672F\u677F\u3002"],
  ["\u5E7C\u513F\u56ED\u8BAD\u7EC3\u8BFE", "\u7ED9\u5E7C\u513F\u56ED\u5927\u73ED\u6559\u505C\u7403", "\u8BFE\u540E\u4ED6\u7ED9\u52A9\u6559\u53D1\u4E86\u6761\u8BED\u97F3\u3002\u201C\u54B1\u4EEC\u961F\u7684\u7EAA\u5F8B\u771F\u597D\u3002\u201D"],
  ["\u5409\u7965\u7269\u4F53\u68C0", "\u966A\u5409\u7965\u7269\u53BB\u8BD5\u65B0\u670D\u88C5", "\u56DE\u6765\u65F6\u4ED6\u62FF\u7740\u4E00\u6761\u5C3E\u5DF4\uFF0C\u8BF4\u5C11\u53D1\u4E86\u4E00\u9897\u6263\u5B50\u3002"],
  ["\u6218\u672F\u8BB2\u5EA7", "\u7ED9\u7403\u8FF7\u8BB2\u4EC0\u4E48\u662F\u8D8A\u4F4D", "\u56DE\u6765\u4EE5\u540E\uFF0C\u4ED6\u81EA\u5DF1\u4E5F\u5F00\u59CB\u4E0D\u786E\u5B9A\u4E86\u3002"],
  ["\u65B0\u7403\u8863\u8BD5\u88C5", "\u66FF\u7403\u961F\u53BB\u8BD5\u7A7F\u65B0\u7403\u8863", "\u5382\u5546\u8BF4\u53F7\u7801\u53EF\u4EE5\u6539\uFF0C\u80A9\u8180\u5F97\u9760\u4ED6\u81EA\u5DF1\u7EC3\u3002"],
  ["\u6E05\u6668\u7535\u53F0", "\u53BB\u7535\u53F0\u4E0A\u65E9\u95F4\u8282\u76EE", "\u4E3B\u6301\u4EBA\u95EE\u4ED6\u5E73\u5E38\u51E0\u70B9\u8D77\u3002\u4ED6\u7B54\uFF0C\u8282\u76EE\u7ED3\u675F\u4EE5\u540E\u3002"],
  ["\u7814\u7A76\u5BF9\u624B", "\u966A\u52A9\u6559\u770B\u4E24\u5C0F\u65F6\u5BF9\u624B\u7684\u5F55\u50CF", "\u4ED6\u770B\u5F97\u5F88\u8BA4\u771F\uFF0C\u8FDE\u5BF9\u65B9\u66FF\u8865\u5E2D\u4E0A\u559D\u4EC0\u4E48\u53E3\u5473\u7684\u6C34\u90FD\u8BB0\u4E86\u4E0B\u6765\u3002"],
  ["\u62DB\u52DF\u7403\u7AE5", "\u5E2E\u5FD9\u6311\u9009\u4E0B\u4E00\u6279\u7403\u7AE5", "\u6700\u540E\u53D8\u6210\u5B69\u5B50\u4EEC\u4E3E\u624B\u8868\u51B3\uFF0C\u4E0B\u6B21\u60F3\u7275\u8C01\u7684\u624B\u3002"],
  ["\u5E7F\u544A\u914D\u97F3", "\u4E3A\u4FF1\u4E50\u90E8\u7684\u5E7F\u544A\u914D\u97F3", "\u5F55\u4E86\u5341\u904D\u3002\u5BFC\u6F14\u6700\u540E\u7528\u4E86\u4ED6\u8BD5\u97F3\u65F6\u90A3\u53E5\u201C\u8FD9\u4E1C\u897F\u771F\u6709\u4EBA\u4E70\u5417\u201D\u3002"],
  ["\u793E\u533A\u8054\u8D5B", "\u53BB\u793E\u533A\u8054\u8D5B\u505A\u73B0\u573A\u89E3\u8BF4", "\u4E2D\u573A\u4F11\u606F\u65F6\uFF0C\u4E24\u961F\u90FD\u9080\u8BF7\u4ED6\u4E0B\u53BB\u8E22\u4E24\u811A\u8BD5\u8BD5\u3002"],
  ["\u770B\u53F0\u503C\u73ED", "\u966A\u7403\u8FF7\u4F1A\u6E05\u70B9\u52A9\u5A01\u65D7", "\u4ED6\u4ECE\u4E00\u5806\u65D7\u5B50\u4E0B\u9762\u7FFB\u51FA\u4E86\u4E0A\u8D5B\u5B63\u5931\u8E2A\u7684\u5927\u9F13\u3002"]
];
function network(C, m) {
  let { D, ids, F, name: N, rel: rel2, P, rnd, take: take2, remember: remember2 } = C, all = D.log.filter((v) => v.type === "favor" && !v.spent && v.called == null && ids.includes(v.debtor) && ids.includes(v.creditor) && v.creditor !== v.debtor), favors = (i, k) => all.find((d2) => d2.creditor === i && d2.debtor === k), e = take2(excursions, "errand", (v) => v[0], 12), d = take2(jobs, "work", (v) => v[0], 12), a = weight(all, (v) => rnd("collector" + v.creditor) + P(v.creditor).firm * 0.12 - (D.series.some((s2) => s2.a === v.creditor) ? 1.4 : 0))?.creditor || weight(ids, (i) => C.castScore(i, "urgent") + P(i).direct * 0.3 - (D.series.some((s2) => s2.a === i) ? 4 : 0)), x = N(a), pool2 = ids.filter((i) => i !== a), off = [F.assistant, F.fan, F.chair][Math.floor(rnd("boss") * 3)], chief = F.jobs[off] + N(off), willingness = (from, to) => 0.43 + 0.14 * rel2(from, to) + 0.085 * P(to).care + 0.048 * P(to).duty - 0.04 * P(to).aim + (favors(from, to) ? 0.33 : 0), rank = (from, i) => willingness(from, i) + rnd("mood" + from + i) * 0.55 + (favors(from, i) ? 0.43 : 0), edges = [], cast = [a];
  for (let step = 0; step < 3; step++) {
    let from = cast.at(-1), to = weight(pool2.filter((i) => !cast.includes(i)), (i) => rank(from, i));
    if (!to) break;
    let prior = favors(from, to), appeal = prior ? "collect" : rel2(from, to) > 0 ? "friend" : from === a && P(from).aim > 0 ? "bribe" : "ask", willingnessHere = willingness(from, to) + (appeal === "bribe" ? 0.1 : 0), accepted = rnd("accept" + from + to) < bound(willingnessHere - 0.31), go = step < 2 && cast.length < ids.length - 1 && !accepted && (step === 0 || P(to).direct > 0 || rnd("chain") < 0.6), act = accepted ? "help" : go ? "relay" : "decline";
    if (edges.push({ from, to, appeal, prior: prior ? { y: prior.y, what: prior.what } : null, act }), cast.push(to), !go) break;
  }
  if (!edges.length) return;
  let shape = edges.map((v) => v.appeal + "." + v.act).join("/");
  if (C.last("chain/" + shape) < 2) return incident(C, m, "visit");
  remember2("chain", shape);
  let z = cast[1], y = N(z), final2 = cast.at(-1), end = N(final2), last = edges.at(-1), distance = d[0] === "\u6E05\u6668\u7535\u53F0" || e[0] === "\u53A8\u623F\u6551\u706B" || e[0] === "\u8131\u53E3\u79C0", recall = x + "\u7B54\u5E94" + e[1] + "\u3002" + (distance ? "\u7403\u961F\u540C\u4E00\u5929\u8981\u6D3E\u4ED6\u968F\u56E2\u53BB\u5916\u5730\uFF0C\u4EFB\u52A1\u662F" + d[1] + "\u3002\u5F53\u5929\u8D76\u4E0D\u56DE\u6765\u3002" : "\u4ED6\u7FFB\u4E86\u904D\u65E5\u7A0B\uFF0C\u624D\u53D1\u73B0\u90A3\u4E2A\u65F6\u95F4\u8FD8\u5F97" + d[1] + "\u3002") + e[2] + "\u3002", lines = [];
  for (let edge of edges) {
    let { from, to, appeal, prior, act } = edge;
    if (prior) {
      let row2 = favors(from, to);
      row2.called = F.y, lines.push("\u7B2C" + prior.y + "\u5B63\uFF0C" + N(to) + "\u6B20\u4E86" + N(from) + "\u4E00\u6B21\u4EBA\u60C5\uFF0C\u8D77\u56E0\u662F\u201C" + prior.what + "\u201D\u3002\u8FD9\u6B21" + N(from) + "\u8BF7\u4ED6\u63A5\u73ED\u3002");
    } else from === a ? lines.push(say(from, { friend: N(to) + "\uFF0C\u8FD9\u4E8B\u513F\u6211\u53EA\u597D\u627E\u4F60\u4E86\u3002\u80FD\u66FF\u6211\u53BB\u4E00\u8D9F\u5417\uFF1F", bribe: N(to) + "\uFF0C\u5E2E\u6211\u628A\u961F\u91CC\u7684\u6D3B\u63A5\u8FC7\u53BB\uFF0C\u665A\u996D\u6211\u5305\u4E00\u5468\u3002", ask: N(to) + "\uFF0C\u80FD\u66FF\u6211\u628A\u7403\u961F\u7684\u5DEE\u4E8B\u529E\u4E86\u5417\uFF1F" }[appeal])) : lines.push(N(from) + "\u8F6C\u5934\u53BB\u627E" + N(to) + (appeal === "bribe" ? "\uFF0C\u8FD8\u5F00\u51FA\u4E00\u5468\u665A\u996D\u7684\u4EF7\u7801\u3002" : "\u5E2E\u5FD9\u3002"));
    if (act === "relay") {
      let line = from === a ? P(to).care > 0 ? "\u6211\u4E0D\u4E00\u5B9A\u8D76\u5F97\u4E0A\uFF0C\u6211\u66FF\u4F60\u518D\u627E\u4E2A\u4EBA\u3002" : "\u7B49\u7B49\uFF0C\u6211\u77E5\u9053\u8C01\u6709\u7A7A\u3002" : P(to).care > 0 ? "\u4F60\u4FE9\u90FD\u8D70\u4E0D\u5F00\uFF1F\u5148\u522B\u6025\uFF0C\u6211\u624B\u5934\u8FD8\u6709\u4E2A\u53F7\u7801\u3002" : "\u8FD9\u4E8B\u90FD\u4F20\u5230\u6211\u8FD9\u513F\u4E86\uFF1F\u6211\u518D\u95EE\u6700\u540E\u4E00\u4E2A\u4EBA\u3002";
      lines.push(say(to, line));
    } else if (act === "decline") lines.push(say(to, prior ? "\u4EBA\u60C5\u6211\u8BA4\u3002\u4F46\u4E0D\u662F\u8FD9\u4E48\u8FD8\u7684\u3002" : "\u7B49\u4E00\u4E0B\uFF0C\u8FD9\u672C\u6765\u662F\u8C01\u7684\u6D3B\uFF1F"));
    else {
      let answer2 = take2((cast.length > 2 ? ["\u884C\uFF0C\u6211\u53BB\u3002\u4E0D\u8FC7\u6700\u540E\u5230\u5E95\u7B97\u8C01\u6B20\u6211\u7684\uFF1F", "\u6211\u80FD\u53BB\u3002\u5148\u7ED9\u6211\u8BB2\u8BB2\uFF0C\u8FD9\u4E8B\u513F\u7ED5\u51E0\u4E2A\u4EBA\u4E86\uFF1F", "\u884C\uFF0C\u522B\u518D\u5F80\u4E0B\u4F20\u4E86\u3002\u8C01\u628A\u5730\u5740\u7ED9\u6211\uFF1F"] : ["\u66FF\u4F60\u53BB\u53EF\u4EE5\uFF0C\u522B\u4E0B\u6B21\u53C8\u5FD8\u4E86\u3002", "\u53D1\u6211\u4E00\u4EFD\u65E5\u7A0B\u3002\u6211\u53EF\u4E0D\u60F3\u518D\u627E\u4E00\u6B21\u66FF\u73ED\u3002", "\u884C\u3002\u6211\u53EA\u7BA1\u8FD9\u4E00\u6B21\u3002", "\u6211\u53BB\u5427\u3002\u8863\u670D\u7A7F\u54EA\u5957\uFF1F", "\u6210\uFF0C\u4F60\u5F97\u4EB2\u81EA\u8DDF\u6559\u7EC3\u8BF4\u6E05\u695A\u3002", "\u6B63\u597D\u6211\u6709\u7A7A\u3002\u4F60\u73B0\u5728\u5C31\u628A\u8FD9\u4E8B\u4ECE\u65E5\u5386\u4E0A\u5212\u4E86\u5427\u3002", "\u7B97\u6211\u4E00\u4E2A\u3002\u4E0B\u56DE\u522B\u62D6\u5230\u6700\u540E\u624D\u8BF4\u3002", "\u6211\u770B\u770B\u2026\u2026\u53BB\u5012\u662F\u80FD\u53BB\u3002\u4F60\u786E\u8BA4\u65F6\u95F4\u4E86\u5417\uFF1F"]).map((t) => [t]), "accept", (v) => v[0], 8)[0];
      remember2("accept", answer2), lines.push(say(to, answer2));
    }
  }
  let choices = [], duty = d[1], mode = last.act === "help" ? "accept" : last.prior ? "refuse" : "stalled";
  mode === "accept" ? choices.push(move("confirm", "\u8BA9" + end + "\u63A5\u73ED\uFF0C" + x + "\u8DDF\u4ED6\u5F53\u9762\u7B97\u6E05\u4EBA\u60C5", chief + "\u53BB\u6838\u5B9E\u63A5\u73ED\u8D44\u683C\u3002\u5FC5\u987B\u5F97\u5230\u5BF9\u65B9\u8BA4\u53EF\u624D\u80FD\u6362\u4EBA\u3002")) : choices.push(move("request", "\u8BF7" + chief + "\u66FF" + x + "\u8DDF" + y + "\u518D\u8C08\u4E00\u6B21", "\u53EA\u6709" + y + "\u81EA\u613F\u63A5\u624B\uFF0C" + x + "\u624D\u80FD\u53BB\u53C2\u52A0\u79C1\u4EBA\u6D3B\u52A8\u3002")), edges.length > 1 && rnd("pair") > 0.48 ? choices.push(move("together", "\u8BA9" + y + "\u548C" + end + "\u7ED3\u4F34\u53BB\uFF0C\u8C01\u90FD\u4E0D\u5355\u72EC\u9876\u73ED", "\u4E24\u4EBA\u5F97\u5148\u540C\u610F\uFF0C\u518D\u7531" + chief + "\u786E\u8BA4\u540D\u5355\u3002")) : rnd("personal") < 0.55 ? choices.push(move("boss", "\u6211\u4EB2\u81EA\u66FF" + x + "\u53BB\uFF0C\u5176\u4ED6\u4EBA\u4E0D\u7528\u63A5\u73ED", "\u4F60\u51FA\u9762\u7533\u8BF7\u4EE3\u73ED\u3002\u4E3B\u529E\u4EBA\u4E0D\u540C\u610F\u7684\u8BDD\uFF0C\u4ECD\u7531" + x + "\u5C65\u884C\u539F\u5B9A\u5B89\u6392\u3002")) : choices.push(move("deny", "\u4E0D\u8BB8\u79C1\u4E0B\u8F6C\u624B\uFF0C" + x + "\u81EA\u5DF1\u53BB", "\u7403\u961F\u5B89\u6392\u4F18\u5148\u3002" + x + "\u8981\u4EB2\u81EA\u53D6\u6D88\u53E6\u4E00\u8FB9\u7684\u7EA6\u5B9A\u3002"));
  let arc = { a, z, base: "network", mode, shape, fact: edges.some((v) => v.prior) ? "debt" : "calendar", official: off };
  return D.series.push(arc), mark(C, shape, a, z), remember2("work", d[0]), remember2("errand", e[0]), rnd("coin") > 0.5 && choices.reverse(), {
    family: "network",
    a,
    b: z,
    participants: [...cast, off],
    title: d[0] + "\u649E\u4E0A\u4E86" + e[0],
    lines,
    recall,
    choices,
    later: !0,
    audit: arc,
    key: shape + "/" + d[0],
    plan: { a, z, official: off, edges, cast, job: d, event: e, mode, shape }
  };
}
function account(C, o) {
  let { P, rel: rel2, F, D, rnd, name: N } = C, { a, z, official: u, edges, cast, policy: k, job: d, event: e } = o, effects2 = [], lines = [], path = [o.shape, k], chances = [], last = cast.at(-1), x = N(a), y = N(z), candidates = k === "boss" ? [F.coach] : k === "deny" ? [] : k === "together" ? [z, last] : [k === "request" ? z : last], agreed = [];
  for (let i of candidates) {
    let prior = D.log.find((v) => v.type === "favor" && !v.spent && v.debtor === i && v.creditor === a), odds = bound(0.48 + P(i).care * 0.07 + rel2(i, a) * 0.1 + rel2(i, F.coach) * 0.07 + (prior ? 0.23 : 0) - (edges.find((v) => v.to === i)?.act === "decline" ? 0.18 : 0)), ok2 = i === F.coach || edges.find((v) => v.to === i)?.act === "help" || rnd("helper" + o.id + i) < odds;
    chances.push([i, ok2]), ok2 && agreed.push(i);
  }
  let ok = candidates.length > 0 && agreed.length === candidates.length;
  if (!(ok && rnd("terms" + o.id) < bound(0.82 + P(u).care * 0.04 + 0.06 * rel2(u, F.coach) - (k === "together" ? 0.1 : 0))))
    path.push(ok ? "denied" : k === "deny" ? "coachVeto" : "withdrew"), ok ? lines.push(N(u) + "\u95EE\u8FC7\u4E86\uFF0C" + (k === "boss" ? "\u4E3B\u529E\u4EBA\u8BF4\u6559\u7EC3\u4E5F\u4E0D\u80FD\u66FF\u7403\u5458\u7B7E\u5230\u3002" : "\u4E3B\u529E\u4EBA\u53EA\u8BA4\u539F\u540D\u5355\u3002")) : k !== "deny" && lines.push(N(candidates.find((i) => !agreed.includes(i))) + (k === "together" ? "\u62D2\u7EDD\u4E86\u4E24\u4E2A\u4EBA\u642D\u73ED\u7684\u63D0\u8BAE\u3002" : "\u6700\u540E\u8FD8\u662F\u62D2\u7EDD\u4E86\u3002")), lines.push(x + "\u63A8\u6389\u4E86\u79C1\u4EBA\u5B89\u6392\uFF0C\u6309\u65F6" + d[1] + "\u3002" + d[2]), k === "deny" && P(a).firm > 0 && effects2.push([a, F.coach, -1]), edges[0].prior && edges[0].act === "decline" && effects2.push([a, z, -1]);
  else {
    path.push("handoff");
    let who2 = candidates.map((i) => i === F.coach ? "\u4F60" : N(i)).join("\u548C");
    lines.push(who2 + "\u63A5\u4E86" + x + "\u7684\u73ED\uFF0C\u8D1F\u8D23" + d[1].replace(/^替球队去|^替全队|^去/, "") + "\u3002" + (k === "boss" && d[0] === "\u5E7C\u513F\u56ED\u8BAD\u7EC3\u8BFE" ? "\u8BFE\u540E\u4F60\u7ED9\u52A9\u6559\u53D1\u4E86\u6761\u8BED\u97F3\u3002\u201C\u54B1\u4EEC\u961F\u7684\u7EAA\u5F8B\u771F\u597D\u3002\u201D" : d[2].replaceAll("\u4ED6", k === "boss" ? "\u4F60" : candidates.length > 1 ? "\u4ED6\u4EEC" : "\u4ED6"))), k === "boss" && effects2.push([a, F.coach, 1]);
    for (let i of candidates.filter((i2) => i2 !== F.coach)) {
      let row2 = D.log.find((v) => v.type === "favor" && !v.spent && v.debtor === i && v.creditor === a);
      row2 ? (row2.spent = !0, path.push("repaid"), lines.push(say(i, "\u4E0A\u56DE\u6B20\u4F60\u7684\uFF0C\u4ECA\u5929\u54B1\u4EEC\u4E24\u6E05\u4E86\u3002"))) : edges[0].appeal === "bribe" && i === z ? (lines.push(say(i, "\u665A\u996D\u4ECE\u4ECA\u5929\u7B97\u3002\u83DC\u5355\u53D1\u4F60\u4E86\u3002")), path.push("dinner")) : (D.log.push({ y: F.y, type: "favor", debtor: a, creditor: i, what: d[0] + "\u4EE3\u73ED" }), lines.push(x + "\u6B20\u4E0B\u4E86" + N(i) + "\u4E00\u6B21\u4EBA\u60C5\u3002"), path.push("newDebt")), effects2.push([a, i, 1]);
    }
    lines.push(x + "\u4ECE\u53E6\u4E00\u8FB9\u56DE\u6765\u65F6\uFF0C" + sides[e[0]]);
  }
  return { effects: effects2, path, chances, lines, text: lines.map((v) => typeof v == "string" ? v : N(v.id) + "\uFF1A\u201C" + v.text + "\u201D").join(" ") };
}
var games2 = [
  ["\u4E00\u5B57\u4E0D\u5DEE", "\u80CC\u51FA\u6559\u7EC3\u4E0A\u4E00\u6B21\u8BB2\u8BDD", "\u4E2A\u5B57", "\u8BB0\u6027", "\u4E2D\u9014\u8BF4\u201C\u6700\u540E\u6211\u518D\u8865\u5145\u4E24\u53E5\u201D\u4E5F\u5F97\u7B97\u8FDB\u53BB"],
  ["\u8C01\u80FD\u5FCD\u4F4F", "\u770B\u81EA\u5DF1\u7684\u5931\u8BEF\u96C6\u9526\u4E0D\u7B11", "\u79D2", "\u5B9A\u529B", "\u7B11\u51FA\u58F0\u624D\u7B97\u8F93"],
  ["\u89E3\u8BF4\u901F\u5EA6", "\u4E00\u53E3\u6C14\u5FF5\u5B8C\u7403\u5458\u540D\u5355", "\u4E2A\u4EBA\u540D", "\u80BA\u6D3B\u91CF", "\u628A\u6559\u7EC3\u5FF5\u6210\u7403\u5458\u5F97\u91CD\u6765"],
  ["\u76F2\u753B\u6218\u672F", "\u95ED\u773C\u753B\u51FA\u7403\u961F\u9635\u578B", "\u4E2A\u4F4D\u7F6E", "\u8BB0\u6027", "\u4F4D\u7F6E\u91CD\u5408\u53EA\u7B97\u4E00\u4E2A"],
  ["\u8033\u529B\u6D4B\u8BD5", "\u53EA\u542C\u811A\u6B65\u58F0\u8BA4\u5BF9\u961F\u53CB", "\u4EBA", "\u8033\u529B", "\u4E0D\u8BB8\u558A\u540D\u5B57\u8BD5\u63A2"],
  ["\u8FA8\u8BA4\u53D1\u578B", "\u53EA\u770B\u540E\u8111\u52FA\u8BA4\u961F\u53CB", "\u4EBA", "\u773C\u529B", "\u4E0D\u6234\u5E3D\u5B50"],
  ["\u9ED8\u5951\u8003\u8BD5", "\u731C\u4E2D\u961F\u53CB\u7684\u5916\u5356\u8BA2\u5355", "\u4EFD", "\u773C\u529B", "\u731C\u4E2D\u4E3B\u98DF\u624D\u7B97"],
  ["\u5355\u811A\u5E73\u8861", "\u5355\u811A\u7AD9\u7740\u63A5\u7535\u8BDD", "\u79D2", "\u5B9A\u529B", "\u6CA1\u4FE1\u53F7\u7684\u65F6\u95F4\u4E0D\u7B97"],
  ["\u7B7E\u540D\u51B2\u523A", "\u5341\u79D2\u949F\u7ED9\u7EB8\u676F\u7B7E\u540D", "\u53EA", "\u624B\u901F", "\u540D\u5B57\u81F3\u5C11\u5F97\u770B\u51FA\u59D3"],
  ["\u62A2\u7B54\u8D5B", "\u5341\u79D2\u5185\u8BF4\u51FA\u6CA1\u8E22\u8FC7\u7684\u4F4D\u7F6E", "\u4E2A", "\u8BB0\u6027", "\u4E2D\u950B\u548C\u6B63\u4E2D\u950B\u53EA\u80FD\u7B97\u4E00\u4E2A"],
  ["\u8C01\u662F\u5367\u5E95", "\u5341\u79D2\u5185\u5728\u52A9\u6559\u624B\u673A\u91CC\u627E\u51FA\u81EA\u5DF1\u7684\u8868\u60C5\u5305", "\u4E2A", "\u773C\u529B", "\u91CD\u590D\u7684\u53EA\u7B97\u4E00\u4E2A"],
  ["\u53E0\u6BDB\u5DFE", "\u5355\u624B\u53E0\u597D\u6BDB\u5DFE", "\u6761", "\u624B\u901F", "\u53E0\u6210\u4E00\u56E2\u7684\u4E0D\u7B97"],
  ["\u62FC\u56FE", "\u4E24\u5206\u949F\u62FC\u597D\u5168\u961F\u7684\u5408\u5F71", "\u5F20\u8138", "\u773C\u529B", "\u5C11\u534A\u5F20\u8138\u4E5F\u4E0D\u7B97"],
  ["\u770B\u53F0\u6307\u8DEF", "\u62A5\u51FA\u7403\u573A\u51FA\u53E3\u7684\u4F4D\u7F6E", "\u4E2A", "\u8BB0\u6027", "\u5458\u5DE5\u901A\u9053\u4E0D\u7B97"],
  ["\u8DF3\u7EF3", "\u7A7F\u5927\u8863\u8DF3\u7EF3", "\u4E0B", "\u80BA\u6D3B\u91CF", "\u8863\u6263\u4E0D\u8BB8\u89E3\u5F00"],
  ["\u6392\u961F\u827A\u672F", "\u628A\u8BAD\u7EC3\u7528\u7684\u6807\u5FD7\u789F\u645E\u8D77\u6765", "\u5C42", "\u624B\u901F", "\u5012\u4E86\u5C31\u505C"],
  ["\u5373\u5174\u5E7F\u544A", "\u7ED9\u4E00\u74F6\u6C34\u60F3\u5E7F\u544A\u8BCD", "\u53E5", "\u80BA\u6D3B\u91CF", "\u4E0D\u8BB8\u63D0\u89E3\u6E34"],
  ["\u5FEB\u95EE\u5FEB\u7B54", "\u7ED9\u6559\u7EC3\u8D77\u7EF0\u53F7", "\u4E2A", "\u8BB0\u6027", "\u6559\u7EC3\u62E5\u6709\u4E00\u7968\u5426\u51B3\u6743"],
  ["\u961F\u6B4C\u63A5\u9F99", "\u5012\u7740\u5531\u961F\u6B4C", "\u53E5", "\u80BA\u6D3B\u91CF", "\u5531\u56DE\u6B63\u5E8F\u5C31\u505C"],
  ["\u573A\u8FB9\u6444\u5F71", "\u7528\u65E7\u76F8\u673A\u6293\u62CD\u961F\u53CB\u817E\u7A7A\u7684\u77AC\u95F4", "\u5F20", "\u624B\u901F", "\u4E24\u811A\u90FD\u5F97\u79BB\u5730"],
  ["\u7403\u8863\u8FA8\u8BA4", "\u8499\u773C\u6478\u7403\u8863\u8BA4\u51FA\u8D5B\u5B63", "\u4EF6", "\u773C\u529B", "\u4E0D\u8BB8\u6478\u6C34\u6D17\u6807\u7B7E"],
  ["\u5C4F\u4F4F\u547C\u5438", "\u770B\u4E00\u6BB5\u6559\u7EC3\u53D1\u706B\u7684\u5F55\u50CF\u4E0D\u7728\u773C", "\u79D2", "\u5B9A\u529B", "\u5FEB\u8FDB\u4E0D\u7B97"],
  ["\u65E9\u9910\u5854", "\u7528\u5410\u53F8\u642D\u4E00\u5EA7\u5854", "\u5C42", "\u624B\u901F", "\u4E0D\u8BB8\u7528\u679C\u9171\u7C98"],
  ["\u52A8\u4F5C\u6355\u6349", "\u9760\u52A8\u4F5C\u6A21\u4EFF\u961F\u91CC\u7684\u4EBA", "\u4EBA", "\u773C\u529B", "\u8981\u6709\u7B2C\u4E09\u4E2A\u4EBA\u8BA4\u51FA\u6765"]
], prizes = [
  ["\u4E0B\u6B21\u5927\u5DF4\u7684\u9760\u7A97\u5EA7\u4F4D", "\u53F8\u673A\u63D0\u9192\u4ED6\u4EEC\uFF0C\u90A3\u6247\u7A97\u521A\u8D34\u4E86\u5E7F\u544A\uFF0C\u4EC0\u4E48\u90FD\u770B\u4E0D\u89C1\u3002"],
  ["\u961F\u957F\u73CD\u85CF\u7684\u96F6\u98DF", "\u961F\u957F\u521A\u521A\u624D\u77E5\u9053\u8FD9\u4EF6\u4E8B\u3002"],
  ["\u7403\u8FF7\u9001\u7684\u4E00\u7BB1\u6C7D\u6C34", "\u961F\u533B\u5F53\u573A\u6536\u8D70\uFF0C\u5BA3\u5E03\u6309\u6708\u53D1\u653E\u3002"],
  ["\u4E00\u5F20\u98DF\u5802\u514D\u6392\u961F\u5238", "\u98DF\u5802\u8BF4\u5468\u672B\u624D\u6709\u6548\u3002\u7403\u961F\u5468\u672B\u90FD\u5728\u5916\u9762\u8E22\u7403\u3002"],
  ["\u52A9\u6559\u7684\u4E00\u5F20\u7B7E\u540D\u7167", "\u52A9\u6559\u8BA4\u771F\u95EE\u4E86\u4E00\u53E5\uFF0C\u80FD\u4E0D\u80FD\u518D\u529E\u4E00\u6B21\u3002"],
  ["\u91C7\u8BBF\u65F6\u7B2C\u4E00\u4E2A\u56DE\u7B54\u95EE\u9898\u7684\u8D44\u683C", "\u8BB0\u8005\u4EEC\u4E00\u5B57\u6392\u5F00\uFF0C\u7B2C\u4E00\u53E5\u5C31\u662F\u600E\u4E48\u770B\u5F85\u6559\u7EC3\u7684\u7528\u4EBA\u3002"],
  ["\u4E00\u5F20\u6E38\u620F\u5385\u7684\u5E74\u5361", "\u5361\u80CC\u9762\u8FD8\u5199\u7740\u7981\u6B62\u5728\u4E0A\u73ED\u65F6\u95F4\u4F7F\u7528\u3002"],
  ["\u7403\u8FF7\u5546\u5E97\u7684\u516B\u6298\u5361", "\u8001\u677F\u8BF4\u7EAA\u5FF5\u7403\u8863\u9664\u5916\u3002\u5E97\u91CC\u76EE\u524D\u53EA\u5356\u7EAA\u5FF5\u7403\u8863\u3002"],
  ["\u7403\u961F\u552F\u4E00\u4E00\u53F0\u7B4B\u819C\u67AA\u7684\u4F18\u5148\u4F7F\u7528\u6743", "\u961F\u533B\u6B63\u5230\u5904\u627E\u90A3\u53F0\u673A\u5668\u3002"],
  ["\u9009\u62E9\u8BAD\u7EC3\u7ED3\u675F\u97F3\u4E50\u7684\u6743\u5229", "\u97F3\u54CD\u8FD8\u5728\u7EF4\u4FEE\u3002"],
  ["\u7403\u961F\u51B0\u7BB1\u6700\u540E\u4E00\u683C", "\u961F\u52A1\u8BF4\u51B0\u7BB1\u660E\u5929\u9664\u971C\u3002"],
  ["\u95E8\u53E3\u5496\u5561\u8F66\u7684\u4EE3\u91D1\u5238", "\u4EE3\u91D1\u5238\u521A\u597D\u591F\u4ED8\u7EB8\u676F\u7684\u94B1\u3002"],
  ["\u4FF1\u4E50\u90E8\u9876\u697C\u505C\u8F66\u4F4D", "\u4E0A\u9876\u697C\u7684\u7535\u68AF\u574F\u4E86\u3002"],
  ["\u65B0\u95FB\u53D1\u5E03\u5385\u7B2C\u4E00\u6392\u7684\u5EA7\u6905", "\u8463\u4E8B\u957F\u8BF4\u53EF\u4EE5\u5750\uFF0C\u4E0D\u80FD\u642C\u8D70\u3002"],
  ["\u4E00\u5F20\u53CC\u4EBA\u7535\u5F71\u7968", "\u7535\u5F71\u8BB2\u7684\u662F\u52A0\u65F6\u8D5B\uFF0C\u65F6\u957F\u4E09\u4E2A\u5C0F\u65F6\u3002"],
  ["\u4E00\u5757\u523B\u7740\u7B2C\u4E00\u540D\u7684\u5956\u724C", "\u7FFB\u8FC7\u6765\u624D\u770B\u89C1\u80CC\u9762\u523B\u7740\u201C\u793E\u533A\u4EB2\u5B50\u7EC4\u201D\u3002"],
  ["\u5927\u5DF4\u4E0A\u7684\u5145\u7535\u63D2\u5EA7", "\u53F8\u673A\u5DF2\u7ECF\u5728\u4E0A\u9762\u63D2\u4E86\u5BFC\u822A\u4EEA\u3002"],
  ["\u5168\u961F\u5408\u7167\u7684\u6B63\u4E2D\u95F4\u4F4D\u7F6E", "\u6444\u5F71\u5E08\u63D0\u9192\uFF0C\u6B63\u4E2D\u95F4\u901A\u5E38\u8E72\u7740\u5409\u7965\u7269\u3002"],
  ["\u7403\u7AE5\u4EEC\u6295\u7968\u9009\u51FA\u7684\u795E\u79D8\u5927\u5956", "\u4E00\u5305\u6050\u9F99\u8D34\u7EB8\uFF0C\u8FD8\u662F\u62C6\u8FC7\u5C01\u7684\u3002"],
  ["\u4E00\u53CC\u5B9A\u5236\u62D6\u978B", "\u978B\u5E95\u5370\u7740\u7403\u961F\u961F\u5FBD\uFF0C\u8D70\u8FC7\u6E7F\u5730\u5168\u662F\u8BC1\u636E\u3002"],
  ["\u961F\u91CC\u6700\u5BBD\u7684\u8863\u67DC", "\u8863\u67DC\u91CC\u6709\u4E00\u6839\u4E0D\u80FD\u62C6\u7684\u627F\u91CD\u67F1\u3002"],
  ["\u8FDB\u573A\u97F3\u4E50\u7684\u5341\u79D2\u72EC\u594F", "\u4E50\u5668\u7531\u7403\u8FF7\u4F1A\u63D0\u4F9B\uFF0C\u53EA\u6709\u9523\u3002"],
  ["\u9910\u5385\u6A71\u7A97\u91CC\u90A3\u53EA\u70E4\u9E21", "\u53A8\u5E08\u8BF4\u90A3\u53EA\u662F\u6A21\u578B\u3002"],
  ["\u9152\u5E97\u623F\u95F4\u5347\u7EA7\u5238", "\u5347\u7EA7\u4E4B\u540E\u80FD\u6B63\u5BF9\u8BAD\u7EC3\u573A\uFF0C\u6559\u7EC3\u4E5F\u80FD\u770B\u89C1\u7A97\u6237\u3002"]
];
function festival(C, a, z) {
  let { F, name: N, rnd, P, D, rel: rel2, take: take2, remember: remember2 } = C, h = C.side(a, "joker", [z]), judge = weight([F.doctor, F.assistant, F.chair, F.fan], (i) => rnd("judge" + i) + P(i).duty * 0.15), [title, task, unit, skill, extra] = take2(games2, "game", (v) => v[0], 10), [prize, tail] = take2(prizes, "prize", (v) => v[0], 10);
  remember2("game", title), remember2("prize", prize);
  let field = [a, z];
  P(h).firm > 0 && rnd("third") < 0.56 && field.push(h);
  let x = N(a), u = N(judge), j = F.jobs[judge] + u, results = field.map((i) => {
    let p = P(i), confidence = p.firm + p.direct, n = Math.max(0, Math.min(9, Math.floor(rnd("result" + i) * 7 + 1 + p.duty * 0.33 + confidence * 0.21))), bid = Math.min(10, Math.max(1, Math.round(5 + confidence + 3 * rnd("bid" + i))));
    return { i, n, bid, show: bid > n + 3 };
  }).sort((l, r) => r.n - l.n), top = results[0], second = results[1], low = results.at(-1), lines = [], effects2 = [], disputed = top.n === second.n, obsessed = P(low.i).firm > 1;
  if (lines.push(field.map(N).join("\u3001") + "\u8981\u6BD4" + skill + "\uFF0C\u9879\u76EE\u662F" + task + "\u3002\u5956\u54C1\u662F" + prize + "\u3002"), rnd("rule") > 0.55 && lines.push(say(judge, extra + "\u3002")), results.some((t) => t.show)) {
    let brag = results.find((t) => t.show);
    lines.push(N(brag.i) + "\u8D5B\u524D\u8BF4\u81F3\u5C11\u80FD\u62FF\u4E0B" + brag.bid + unit + "\u3002");
  }
  lines.push(j + "\u62A5\u51FA\u6210\u7EE9\u3002" + results.map((v) => N(v.i) + " " + v.n + unit).join("\uFF0C") + "\u3002");
  let result;
  disputed ? P(judge).firm > 0 ? (result = "withhold", lines.push("\u5E76\u5217\u7B2C\u4E00\u3002" + u + "\u5BA3\u5E03\u62E9\u65E5\u91CD\u8D5B\uFF0C\u5956\u54C1\u5148\u7531\u4ED6\u4FDD\u7BA1\u3002")) : (result = "share", lines.push("\u5E76\u5217\u7B2C\u4E00\u3002\u51E0\u4E2A\u4EBA\u5F97\u81EA\u5DF1\u5546\u91CF\u600E\u4E48\u5206\u3002"), effects2.push([top.i, second.i, 1])) : obsessed && rel2(top.i, low.i) < 0 && rnd("challenge") < 0.6 ? (result = "protest", lines.push(say(low.i, "\u6211\u7533\u8BF7\u91CD\u8D5B\u3002\u88C1\u5224\u8DDF\u4ED6\u8BA4\u8BC6\u3002"), say(judge, "\u6211\u8DDF\u4F60\u4E5F\u8BA4\u8BC6\u3002")), effects2.push([judge, low.i, -1])) : P(top.i).care > 1 && rel2(top.i, low.i) > 0 ? (result = "gift", lines.push(N(top.i) + "\u8D62\u4E86\uFF0C\u5374\u628A\u5956\u54C1\u585E\u7ED9\u4E86\u6700\u540E\u4E00\u540D\u3002"), effects2.push([top.i, low.i, 1])) : (result = "win", lines.push(N(top.i) + "\u62FF\u4E86\u7B2C\u4E00\u3002")), lines.push(tail);
  let audit = { mode: "game", shape: "play/" + skill + "/" + result, a, z, base: title, official: judge };
  return D.briefs.push(audit), mark(C, title, a, z), { a, b: z, key: title, title, recall: "", lines, family: "short", effects0: effects2, choices: [], participants: [...field, judge], audit, fixture: F.clubs[F.team], stamp: "\u7B2C" + F.y + "\u5B63 \xB7 \u573A\u5916", date: C.date };
}

// src/game/competition/chapters.js
function roll(s2) {
  let z = 2166136261;
  for (let c of s2) z = Math.imul(z ^ c.charCodeAt(0), 16777619);
  return (z >>> 0) / 4294967296;
}
function book() {
  return { round: 0, people: {}, seen: {}, role: {}, draft: [], year: 0 };
}
var pos = ["\u95E8\u5C06", "\u540E\u536B", "\u4E2D\u573A", "\u524D\u950B"];
function begin(b, F) {
  let { y, team: team2, squad, drafts, names: names2 } = F;
  if (b.year !== y) {
    b.year = y, b.count = 0, b.tones = [], b.leads = [], b.games = [], b.lastYear = b.inYear || {}, b.inYear = {}, b.lastPick = -9;
    for (let [id2, row2] of Object.entries(squad)) {
      let p = b.people[id2] ??= { name: names2[id2], years: [], matches: 0, g: 0, a: 0, finals: [], dry: 0, apps: [], last: 0 };
      p.name = names2[id2], p.lastYearApps = p.last === y - 1 ? b.lastYear[id2]?.matches : 0, p.lastYearGoals = b.lastYear[id2]?.g, row2[0] === team2 && (p.last !== y - 1 && (p.apps = [], p.dry = 0), p.last = y, p.years.push(y), b.inYear[id2] = { matches: 0, g: 0, a: 0 });
    }
    for (let [a, ...other] of drafts) for (let id2 of other)
      squad[a]?.[0] === team2 && squad[id2] && squad[id2][0] !== team2 && squad[id2][1] === squad[a][1] && b.draft.push({ y, a, id: id2, to: squad[id2][0], role: pos[squad[a][1]] });
    b.draft = b.draft.filter((q) => y - q.y <= 12);
  }
}
function readDate(b, F, m) {
  begin(b, F);
  let { y, team: team2, squad, names: names2, clubs: clubs2, seed, assistant, chair, fan, acts } = F, { r, kind, date, g: [gf, ga], op, us, them } = m, league2 = kind === "league", final2 = !league2 && r === 3, P = (id2) => b.people[id2], N = (id2) => P(id2)?.name || names2[id2], club2 = clubs2[team2], rival = clubs2[op], fixture = club2 + " " + gf + "\u6BD4" + ga + " " + rival, stamp2 = "\u7B2C" + y + "\u5B63 \xB7 " + (league2 ? "\u8054\u8D5B\u7B2C" + r + "\u8F6E" : ["\u676F\u8D5B\u8D44\u683C\u8D5B", "\u676F\u8D5B\u516B\u5F3A", "\u676F\u8D5B\u534A\u51B3\u8D5B", "\u676F\u8D5B\u51B3\u8D5B"][r]), g = (id2) => us.find((t) => t[0] === id2)?.[1] || 0, played = (id2) => us.some((t) => t[0] === id2), people = Object.keys(squad).filter((a) => squad[a][0] === team2), age2 = (a) => squad[a][2], role = (a) => squad[a][1], I = (id2) => b.inYear[id2] ??= { matches: 0, g: 0, a: 0 }, random2 = (key3) => roll([key3, y, team2, seed].join("/"));
  b.round++;
  for (let id2 of people) {
    let p = P(id2), line = us.find((t) => t[0] === id2);
    if (p.apps = p.apps.slice(-6).concat(!!line), !!line) {
      for (let item of [p, I(id2)])
        item.matches++, item.g += line[1], item.a += line[2];
      p.priorDry = p.dry, p.dry = line[1] ? 0 : p.dry + 1;
    }
  }
  let past = b.games.slice();
  b.games.push({ r, kind, op, gf, ga, date, keeper: us.find((t) => squad[t[0]]?.[1] === 0)?.[0] });
  let won = gf > ga || gf === ga && m.pen === team2, loss = gf < ga || gf === ga && m.pen != null && m.pen !== team2, firstKeeper = b.games.at(-1).keeper, recent = acts.filter((e) => e.y === y && e.d <= date);
  final2 && loss && firstKeeper && P(firstKeeper).finals.push(y);
  for (let [a, n] of us) if (n && P(a)) {
    let p = P(a);
    p.lastGoal = p.goalRound, p.goalRound = b.round, p.oldOpp = p.opponents || {}, p.opponents = { ...p.oldOpp, [op]: { y } };
  }
  let payoff = b.open;
  if (b.open = null, payoff) {
    let { key: key3, a, j } = payoff, x = N(a), text = "", sign2 = 0;
    if (key3 === "console") {
      let [u, v] = payoff.pred;
      text = "\u52A9\u6559\u62C6\u5F00\u7EB8\u6761\u3002\u6E38\u620F\u91CC\u662F" + u + "\u6BD4" + v + "\uFF0C\u672C\u573A\u662F" + gf + "\u6BD4" + ga + "\u3002", u === gf && v === ga ? text += x + "\u6838\u4E86\u4E24\u904D\uFF0C\u62AC\u5934\u95EE\u4F60\uFF1A\u201C\u90A3\u2026\u2026\u6211\u80FD\u9886\u4E24\u4EFD\u5DE5\u8D44\u5417\uFF1F\u201D" : j === 1 && g(a) ? text += x + "\u4ECA\u5929\u8FDB\u4E86" + g(a) + "\u7403\u3002\u4ED6\u628A\u638C\u673A\u5012\u6263\u5728\u684C\u4E0A\uFF1A\u201C\u6559\u7EC3\uFF0C\u60A8\u6BD4\u6211\u4F1A\u7528\u6211\u3002\u201D" : !played(a) && j === 1 ? text += "\u6E38\u620F\u548C\u73B0\u5B9E\u90FD\u6CA1\u8BA9\u4ED6\u4E0A\u573A\u3002" + x + "\u628A\u638C\u673A\u63A8\u7ED9\u4F60\uFF1A\u201C\u8981\u4E0D\uFF0C\u60A8\u66FF\u6211\u8DDF\u90A3\u4E2A\u6559\u7EC3\u8C08\u8C08\uFF1F\u201D" : played(a) ? g(a) ? text += x + "\u5728\u81EA\u5DF1\u7684\u8FDB\u7403\u6570\u4E0B\u9762\u753B\u4E86\u4E2A\u5708\uFF1A\u201C\u6BD4\u5206\u662F\u731C\u9519\u4E86\u3002\u7528\u4EBA\u6CA1\u9519\u5427\uFF1F\u201D" : text += x + "\u9ED8\u9ED8\u6309\u4E86\u91CD\u5F00\u3002" + assistant + "\u62E6\u4F4F\u4ED6\uFF1A\u201C\u5148\u628A\u4E3B\u6559\u7EC3\u8058\u56DE\u6765\u3002\u201D" : text += "\u73B0\u5B9E\u91CC\u4ED6\u6CA1\u4E0A\u573A\u3002\u6E38\u620F\u91CC\u4ED6\u8FDE\u591C\u7ED9\u81EA\u5DF1\u529E\u4E86\u8F6C\u4F1A\uFF1A\u201C\u6559\u7EC3\uFF0C\u73B0\u5728\u60A8\u8981\u4E0D\u8981\u8BFB\u6863\uFF1F\u201D", sign2 = played(a) ? 1 : 0;
    } else key3 === "barber" ? text = g(a) ? j === 0 ? "\u4ED6\u8FDB\u4E86" + g(a) + "\u4E2A\u3002\u4F60\u521A\u5750\u4E0A\u7406\u53D1\u6905\uFF0C" + x + "\u5C31\u6458\u4E86\u5E3D\u5B50\u3002\u7406\u53D1\u5E08\u770B\u4E00\u773C\u4ED6\u7684\u5149\u5934\uFF1A\u201C\u548C\u4ED6\u4E00\u6837\uFF1F\u90A3\u6211\u628A\u955C\u5B50\u4E5F\u8F6C\u8FC7\u53BB\u5427\u3002\u201D" : "\u4ED6\u8FDB\u4E86" + g(a) + "\u4E2A\u3002\u7406\u53D1\u5E97\u521A\u5F00\u95E8\uFF0C\u961F\u53CB\u5DF2\u7ECF\u62FF\u7740\u6BD4\u8D5B\u8BB0\u5F55\uFF0C\u6765\u6570\u4F60\u5934\u4E0A\u8BE5\u5243\u51E0\u9053\u6760\u4E86\u3002" : played(a) ? "\u4F60\u4FDD\u4F4F\u4E86\u5934\u53D1\u3002" + x + "\u628A\u9884\u7EA6\u5355\u63E3\u8FDB\u515C\u91CC\uFF1A\u201C\u6559\u7EC3\uFF0C\u4E0B\u6B21\u6211\u518D\u62FF\u8FD9\u5F20\u5355\u5B50\u627E\u60A8\uFF0C\u522B\u88C5\u4E0D\u8BA4\u8BC6\u6211\u554A\u3002\u201D" : "\u8FD9\u573A" + x + "\u6CA1\u4E0A\u3002\u7406\u53D1\u5E08\u628A\u4E24\u5F20\u9884\u7EA6\u5355\u6495\u4E86\uFF1A\u201C\u8E22\u4E0D\u4E0A\u53EF\u4E0D\u80FD\u7B97\u4F60\u8F93\u3002\u201D" : key3 === "eggs" ? text = ga === 0 ? j === 0 ? "\u9762\u9986\u8001\u677F\u6253\u6765\u7535\u8BDD\uFF1A\u201C\u60A8\u8BF4\u9E21\u86CB\u7B97\u60A8\u7684\u3002\u521A\u624D\u5BA2\u961F\u7403\u8FF7\u4E5F\u62FF\u7740\u4F1A\u5458\u8BC1\u6765\u4E86\uFF0C\u54B1\u4EEC\u8BA4\u5417\uFF1F\u201D" : "\u9762\u9986\u7684\u6D77\u62A5\u4E0A\uFF0C\u95E8\u5C06\u62B1\u7740\u7403\uFF0C\u8001\u677F\u62B1\u7740\u4E00\u7B50\u9E21\u86CB\u3002\u4E24\u4E2A\u4EBA\u5934\u9876\u540C\u4E00\u884C\u5B57\u2014\u2014\u4ECA\u5929\u4E00\u4E2A\u90FD\u6CA1\u6F0F\u3002" : "\u7403\u961F\u4E22\u4E86" + ga + "\u7403\u3002\u9762\u9986\u6CA1\u6302\u5E86\u795D\u6D77\u62A5\u3002\u95E8\u5C06\u7897\u91CC\u5374\u6709\u4E24\u4E2A\u86CB\uFF0C\u8001\u677F\u8BF4\uFF1A\u201C\u4E00\u4E2A\u7B97\u6211\u7684\uFF0C\u4E00\u4E2A\u7B97\u4F60\u6559\u7EC3\u7684\u3002\u201D" : key3 === "mascot" ? text = m.rank === 1 ? j === 0 ? "\u8463\u4E8B\u957F" + chair + "\u6458\u4E0B\u5409\u7965\u7269\u5934\u5957\uFF0C\u773C\u955C\u5168\u662F\u96FE\u3002\u201C\u8FD8\u6709\u591A\u8FDC\uFF1F\u201D\u4F60\u6CA1\u544A\u8BC9\u4ED6\uFF0C\u961F\u5458\u4EEC\u5DF2\u7ECF\u628A\u7EC8\u70B9\u7EBF\u5F80\u540E\u632A\u4E86\u4E24\u6B21\u3002" : "\u51A0\u519B\u5E86\u5178\u4E0A\uFF0C\u8463\u4E8B\u957F\u8001\u8001\u5B9E\u5B9E\u7A7F\u4E0A\u4E86\u5409\u7965\u7269\u670D\u3002\u4F60\u521A\u62FF\u8D77\u8BDD\u7B52\uFF0C\u91CC\u9762\u4F20\u6765\u4E00\u53E5\uFF1A\u201C\u5148\u5E2E\u6211\u62C9\u4E00\u4E0B\u80CC\u540E\u7684\u62C9\u94FE\u3002\u201D" : "\u8054\u8D5B\u6700\u7EC8\u7B2C" + m.rank + "\u3002\u8463\u4E8B\u957F\u628A\u5409\u7965\u7269\u670D\u8FD8\u7ED9\u4E86\u961F\u52A1\u3002\u7B2C\u4E8C\u5929\uFF0C\u8863\u67B6\u4E0A\u591A\u4E86\u4E00\u5F20\u5E72\u6D17\u5355\uFF0C\u80CC\u9762\u662F\u4ED6\u7684\u5B57\uFF1A\u201C\u522B\u9000\uFF0C\u7559\u7740\u3002\u201D" : key3 === "voice" ? text = g(a) ? j === 0 ? "\u8FDB\u7403\u540E\uFF0C\u5988\u5988\u63E1\u4F4F\u8BDD\u7B52\uFF0C\u558A\u4E86\u4E00\u58F0\u4ED6\u7684\u5C0F\u540D\u3002\u6EE1\u573A\u7403\u8FF7\u5934\u4E00\u56DE\u77E5\u9053\uFF0C\u539F\u6765" + x + "\u8FD8\u53EB\u201C\u5C0F\u6EE1\u201D\u3002" : "\u4ED6\u8FDB\u7403\u4E86\u3002\u8BDD\u7B52\u9012\u5230\u624B\u91CC\uFF0C\u8001\u961F\u53CB\u53EA\u5FF5\u4E86\u4ED6\u7684\u59D3\u3002\u5269\u4E0B\u7684\u5B57\uFF0C\u5168\u8BA9\u770B\u53F0\u558A\u5B8C\u4E86\u3002" : "\u4ED6\u6CA1\u8FDB\u7403\u3002\u6563\u573A\u4EE5\u540E\uFF0C" + (j === 0 ? "\u5988\u5988" : "\u8001\u961F\u53CB") + "\u4E00\u4E2A\u4EBA\u8D70\u8FDB\u5E7F\u64AD\u5BA4\u3002\u7A7A\u8361\u8361\u7684\u770B\u53F0\u542C\u89C1\u4E86\u4E00\u6B21\u8FDF\u5230\u7684\u62A5\u5E55\uFF1A\u201C\u8C22\u8C22\u4F60\uFF0C" + x + "\u3002\u201D" : key3 === "rain" ? text = won ? "\u5B69\u5B50\u5728\u8F66\u95E8\u53E3\u63A5\u8FC7" + (j ? "\u7B7E\u6EE1\u540D\u5B57\u7684" : "\u90A3\u628A\u9EC4\u8272\u7684") + "\u4F1E\u3002\u7238\u7238\u8BF4\u8FD9\u6B21\u4E0D\u7528\u7B49\u4E0B\u96E8\u4E86\u3002\u201C\u4ED6\u628A\u4E0B\u573A\u7968\u4E5F\u4E70\u4E86\u3002\u201D" : "\u7EC8\u573A\u540E\uFF0C" + x + "\u8D70\u51FA\u53BB\u8FD8\u4F1E\u3002\u5C0F\u7403\u8FF7\u6446\u6446\u624B\uFF1A\u201C\u518D\u501F\u4F60\u4E00\u573A\u3002\u4E0B\u56DE\u8D62\u4E86\u4F60\u518D\u8FD8\u3002\u201D" : key3 === "bus" ? text = gf > 0 ? j ? "\u961F\u6B4C\u6309\u7EA6\u5B9A\u653E\u4E86" + gf + "\u904D\u3002\u53F8\u673A\u628A\u97F3\u91CF\u8C03\u5230\u6700\u5C0F\uFF0C\u540E\u6392\u8FD8\u662F\u9F50\u58F0\u5531\u5B8C\u4E86\u6700\u540E\u4E00\u53E5\u3002" : "\u5927\u5DF4\u8FD8\u6CA1\u53D1\u52A8\uFF0C\u53F8\u673A\u5DF2\u7ECF\u628A\u6B4C\u5531\u5B8C\u4E86\u3002" + x + "\u62B1\u7740\u5409\u4ED6\u95EE\uFF1A\u201C\u60A8\u628A\u6211\u4EEC\u90A3\u6BB5\u4E5F\u5531\u4E86\uFF0C\u6211\u4EEC\u5E72\u4EC0\u4E48\uFF1F\u201D" : "\u7403\u961F\u6CA1\u8FDB\u7403\u3002\u56DE\u7A0B\u8F66\u91CC\u6CA1\u4EBA\u5F00\u53E3\uFF0C\u53F8\u673A\u8F7B\u8F7B\u54FC\u4E86\u4E00\u53E5\u3002\u6700\u540E\u4E00\u6392\u5148\u63A5\u4E0A\u4E86\u7B2C\u4E8C\u53E5\u3002" : key3 === "gloves" && (text = firstKeeper === a ? ga === 0 ? "\u4ED6\u628A\u624B\u5957\u7FFB\u8FC7\u6765\uFF0C\u638C\u5FC3\u5199\u7740\u961F\u53CB\u7684\u540D\u5B57\u3002\u201C\u7B97\u4ED6\u4E5F\u5B88\u4E86\u4E00\u573A\u3002\u201D" : "\u4ED6\u628A\u624B\u5957\u6D17\u5E72\u51C0\u8FD8\u4E86\u56DE\u53BB\u3002\u201C\u7403\u662F\u6211\u4E22\u7684\uFF0C\u624B\u5957\u6CA1\u95EE\u9898\u3002\u201D" : x + "\u8FD9\u573A\u6CA1\u4E0A\u3002\u4ED6\u628A\u624B\u5957\u8FD8\u56DE\u53BB\uFF0C\u76D2\u5B50\u91CC\u591A\u4E86\u4E00\u5F20\u5B57\u6761\u3002\u201C\u4ECA\u5929\u5750\u5728\u4E0B\u9762\uFF0C\u6211\u624D\u77E5\u9053\u4F60\u6BCF\u6B21\u770B\u7740\u6211\u5B88\u95E8\u6709\u591A\u7740\u6025\u3002\u201D");
    if (!text) throw Error("Missing outcome " + key3);
    return { follow: payoff.id, fixture, stamp: stamp2, date, text, sign: sign2 };
  }
  return produce(b, F, m, fixture, stamp2);
}
function settle(b, e, j, id2, seed) {
  if (e.family) return direct(b, e, j, id2);
  e.later && (b.open = { id: id2, key: e.key, a: e.a, j, pred: [0, 1].map((i) => Math.floor(roll([i, seed, e.y, e.date, e.a, j].join("|")) * 4)) });
}

// src/game/competition/life-game.js
var next = (s2) => s2.weeks.find((w) => !w.games.length || w.games.some((f) => f.away !== null && !f.result));
function blocked(s2) {
  return !!(s2.life?.stage || s2.life?.queue?.length || s2.life?.note);
}
var mine2 = (s2, w) => w?.games.find((f) => !f.result && f.away !== null && [f.home, f.away].includes(s2.club));
function ready(s2) {
  let L = s2.life ??= createLife();
  L.focus = s2.club, L.queue ??= [], L.H ??= {}, L.badges ??= [], prepareLife(L, s2);
  let ids = s2.world.clubs[s2.club].shirts;
  for (let p of roster(s2, s2.club)) {
    let h = L.H[p.id];
    if (!h || h.year !== s2.season) {
      let gone = h?.year === s2.season - 1 ? h.friends?.find((id2) => !ids.includes(id2)) : null;
      L.H[p.id] = { year: s2.season, gone, last: [], prevGoals: 0, latest: -99, streak: 0, dry: 0, now: { played: 0, goals: 0 } };
    }
  }
  return L.year !== s2.season && (L.badges = [], L.year = s2.season, L.today = Math.max(-1, s2.day), s2.day === 0 && !s2.prepared && (L.today = -1), reviewLife(L, s2)), L;
}
function advanceLife(s2, w) {
  if (blocked(s2)) return !1;
  let L = ready(s2);
  for (let id2 of L.open.slice()) {
    let e = L.history[id2 - 1];
    s2.world.clubs[s2.club].shirts.includes(e.a) || (e.follow = "\u7403\u5458\u5DF2\u79BB\u961F\uFF0C\u7EA6\u5B9A\u7EC8\u6B62\u3002", L.open = L.open.filter((v) => v !== id2), delete L.people[e.a].chance);
  }
  for (; L.today < matchDay(w); )
    if (dayLife(L, s2, ++L.today, L.H, null), L.queue.length || brief(s2, L.today))
      return s2.day = L.today, !1;
  return !0;
}
function response(s2, id2, j) {
  let L = s2.life;
  if (!L || L.note || L.queue[0]?.id !== id2 || !Number.isInteger(j) || !L.queue[0].choices[j]) throw Error("\u8BE5\u51B3\u5B9A\u5DF2\u66F4\u65B0");
  let e = L.queue.shift();
  answerLife(L, s2, e, j), L.note = e.id;
}
function checkEligible(s2, w, f) {
  if (!s2.life || ![f.home, f.away].includes(s2.club)) return;
  let L = ready(s2);
  L.elig = Object.fromEntries(s2.world.clubs[s2.club].shirts.map((a, i) => [a, !ban(s2, w.kind, s2.club, i + 1)]));
}
function finishFixture(s2, w, f) {
  if (!s2.life || ![f.home, f.away].includes(s2.club)) return;
  let L = s2.life, c = s2.club, played = f.lineups[c], opponent = s2.world.clubs[f.home === c ? f.away : f.home].name;
  for (let p of roster(s2, c)) {
    let a = p.id, h = L.H[a], row2 = played.find((v) => v[0] === a);
    h && (row2 ? (h.now.played++, h.now.goals += row2[1], h.prevGoals = row2[1], h.latest = matchDay(w), h.oppo = opponent, h.lastScoringGap = h.dry, h.dry = row2[1] ? 0 : h.dry + 1, h.streak++) : h.streak = 0, L.elig[a] && (h.last = [...h.last, { g: !!row2 }].slice(-5)));
  }
  let watch = [...L.open];
  afterMatch(L, s2, c, f, matchDay(w)), L.badges = watch.filter((id2) => !L.open.includes(id2));
}
function endLifeYear(s2) {
  let L = s2.life;
  if (!L) return;
  let ids = s2.world.clubs[s2.club].shirts;
  L.badges.push(...L.open), closeLife(L, s2);
  for (let a of ids) {
    let A = L.people[a];
    L.H[a] && (L.H[a].friends = friends(s2, a, s2.club).map((p) => p.id)), A?.release?.club === s2.club && A.release.end <= s2.season && (s2.world.contracts[a].leaveAtEnd = !0, delete A.release);
  }
}
function plans(s2) {
  let L = s2.life, w = next(s2), f = mine2(s2, w), t = s2.world.clubs[s2.club];
  return L ? L.open.map((id2) => L.history[id2 - 1]).filter((e) => e.k === "\u673A\u4F1A" || e.k === "\u5A5A\u793C" && e.leave).map((e) => {
    let n = t.shirts.indexOf(e.a) + 1, out = e.k === "\u5A5A\u793C", held = !!(f && n && ban(s2, w.kind, s2.club, n)), starter = s2.plan.starters.includes(n), can = !!(f && s2.prepared === w.kind + "-" + w.round), message2 = n ? out ? "\u5A5A\u793C\u8BF7\u5047\uFF0C\u7F3A\u5E2D\u672C\u573A" : f ? held ? "\u672C\u573A\u4E0D\u53EF\u51FA\u573A\uFF0C\u671F\u9650\u987A\u5EF6" : n > 16 ? "\u8FD8\u5728\u50A8\u5907\u540D\u5355" : starter ? "\u5DF2\u6392\u5165\u9996\u53D1\uFF0C\u8D5B\u540E\u6838\u5BF9" : "\u5C1A\u672A\u9996\u53D1\uFF0C\u66FF\u8865\u5B9E\u9645\u767B\u573A\u4E5F\u7B97" : "\u7B49\u5F85\u4E0B\u4E00\u573A\u672C\u961F\u6BD4\u8D5B" : "\u5DF2\u79BB\u961F", final2 = e.left === 1 && !held && !starter && !out && can;
    return { id: e.id, a: e.a, n, name: L.people[e.a].name, final: final2, out, message: message2, starter, held, left: e.left };
  }) : [];
}
function validateLife(s2) {
  let L = s2.life;
  if (L) {
    if (!Array.isArray(L.history) || !Array.isArray(L.queue) || !Array.isArray(L.open) || !L.people || !Array.isArray(L.calls) || L.serial !== L.history.length + L.queue.length) throw Error("\u4E8B\u4EF6\u8BB0\u5F55\u4E0D\u5B8C\u6574");
    if (L.open.some((id2) => !L.history[id2 - 1]?.track) || L.history.some((e, i) => e.id !== i + 1 || !e.answer || !e.result) || L.queue.some((e, i) => e.id !== L.history.length + i + 1 || !Array.isArray(e.choices) || e.choices.length !== 3 || !e.actors.every((id2) => L.people[id2]))) throw Error("\u4E8B\u4EF6\u8FDB\u5EA6\u4E0D\u5B8C\u6574");
  }
}
function frame(s2) {
  let L = s2.life, c = s2.club, t = s2.world.clubs[c], squad = {}, names2 = {};
  for (let team2 of s2.world.clubs) for (let id2 of team2.shirts) {
    let p = s2.world.people[id2];
    p && (names2[id2] = p.name, squad[id2] = [team2.id, group(p), years(s2, p), 0, retiring(s2, p) ? 1 : 0]);
  }
  let assistant = t.staff[0].id, doctor = t.staff[3].id, chair = "board" + c, fan = "fans" + c;
  return {
    y: s2.season,
    team: c,
    seed: s2.world.seed,
    clubs: s2.world.clubs.map((v) => v.name),
    squad,
    names: names2,
    people: L.people,
    coach: t.boss,
    assistant,
    doctor,
    chair,
    fan,
    jobs: { [assistant]: "\u52A9\u6559", [doctor]: "\u961F\u533B", [chair]: "\u8463\u4E8B\u957F", [fan]: "\u7403\u8FF7\u4F1A\u4EE3\u8868" },
    rel: (i, k) => Math.max(-2, Math.min(2, Math.round((bond(s2, i, k) - 50) / 20))),
    drafts: s2.draftMemory || [],
    acts: L.history.filter((v) => ["\u673A\u4F1A", "\u7269\u54C1"].includes(v.k)).map((v) => ({ y: v.year, d: v.day, k: v.k, a: v.a, b: v.b, fo: v.follow, item: v.item, fight: v.fight }))
  };
}
function brief(s2, d) {
  let L = s2.life;
  if (d < 3 || d > 118 || !L.book || L.queue.length || L.stage) return !1;
  let base = L.history.filter((v) => v.year === s2.season && !v.prev && !v.later).length, target2 = 16 + Math.floor(draw("count" + s2.world.seed + "/" + s2.season) * 2);
  if (base >= target2 || d < Math.round((base + 1) * 116 / target2) - Math.floor(draw(s2.world.seed + "starts" + s2.season + base) * 4)) return !1;
  let F = frame(s2), e = quick(L.book, F, d);
  return e ? (stage(s2, F, e), !0) : !1;
}
function chapters(s2, w, rows3) {
  let L = s2.life, c = s2.club, f = w.games.find((g) => g.away !== null && g.result && [g.home, g.away].includes(c));
  if (!L || s2.trialLife || !f) return;
  let op = f.home === c ? f.away : f.home, rank = rows3.findIndex((v) => v.club === c) + 1, { home: home2, away, penaltyWinner: pen } = f.result, b = L.book ??= book(), F = frame(s2), date = matchDay(w), e = readDate(b, F, {
    date,
    r: w.round,
    kind: w.kind,
    g: f.home === c ? [home2, away] : [away, home2],
    op,
    pen,
    rank,
    gap: rows3[0].pts - rows3[rank - 1].pts,
    us: f.lineups[c],
    them: f.lineups[op]
  });
  e && stage(s2, F, e);
}
function stage(s2, F, e) {
  let L = s2.life, c = s2.club, t = s2.world.clubs[c], { squad, names: names2 } = F, paras = (e.lines || []).map((v) => {
    if (typeof v == "string") return v;
    let p = s2.world.people[v.id];
    return { ...v, name: p?.name || L.people[v.id]?.name || names2[v.id], portrait: squad[v.id] ? p?.portrait : null };
  });
  if (e.follow) {
    let q = L.history[e.follow - 1];
    q.follow = e.fixture + "\u3002" + e.text, q.followDay = e.date, q.outcome = e.path, q.checksStory = e.chances, e.sign && change(L, s2, q, q.a, t.boss, e.sign);
    for (let [i, k, by] of e.effects || [])
      q.actors.includes(i) || q.actors.push(i), q.actors.includes(k) || q.actors.push(k), change(L, s2, q, i, k, by);
    e.effects?.some(([a, b, d]) => d < 0 && [q.a, q.b].includes(a) && [q.a, q.b].includes(b)) && e.date < 115 && F.rel(q.a, q.b) <= -1 && t.shirts.includes(q.a) && t.shirts.includes(q.b) && L.calls.push({ due: e.date + 2, k: "\u7834\u51B0", parent: q.id }), L.stage = { ...e, paras };
    return;
  }
  (L.lastChapter ??= {})[e.a] = s2.season * 130 + e.date;
  let reminder = e.plan?.claim ? L.people[e.a].name + "\u60F3" + e.plan.claim.first + "\u3002" + (["stake", "rescue", "swap"].includes(e.plan.mode) ? "\u5F53\u65F6\u63D0\u5230\u7684\u6761\u4EF6\u662F\u201C" + e.plan.other.do + "\u201D\u3002" : "") : e.plan?.label ? "\u9884\u6D4B\u662F\u201C" + e.plan.label + "\u201D" : e.family === "object" ? e.lines.map((v) => typeof v == "string" ? v : L.people[v.id].name + "\u8BF4\u201C" + v.text + "\u201D").slice(0, 1).join("") : "", actors = [...new Set([e.a, e.b, t.boss, ...e.participants || [], ...e.lines.map((v) => v.id)].filter((id2) => id2 && L.people[id2]))], lines = paras.map((v) => typeof v == "string" ? v : v.name + "\uFF1A\u201C" + v.text + "\u201D");
  L.stage = {
    ...e,
    reminder,
    id: L.serial + 1,
    k: "\u624B\u8BB0",
    year: s2.season,
    c,
    day: e.date,
    coach: t.boss,
    actors,
    paras,
    lines,
    contextText: e.recall,
    effects: [],
    role: "\u573A\u5916",
    u: t.staff[0].id,
    options: e.choices,
    choices: e.choices.map((v) => v.text)
  };
}
function resolveChapter(s2, id2, j) {
  let L = s2.life, e = L?.stage;
  if (!e || (e.follow || e.id) !== id2 || !Number.isInteger(j) || j < 0 || j >= Math.max(1, e.choices?.length || 0)) throw Error("\u6545\u4E8B\u8FDB\u5EA6\u5DF2\u66F4\u65B0");
  if (e.follow) {
    L.stage = null;
    return;
  }
  if (L.queue.length || L.note || e.id !== L.serial + 1) throw Error("\u8BF7\u5148\u5904\u7406\u4E0A\u4E00\u4EF6\u4E8B");
  let pick2 = e.options[j];
  e.j = j, e.answer = pick2?.text || "\u8BFB\u5B8C\u4E86", e.result = pick2?.result || "\u5DF2\u6536\u5F55\u5728\u6267\u6559\u624B\u8BB0\u3002", pick2?.sign && change(L, s2, e, e.a, e.coach, pick2.sign), settle(L.book, e, j, id2, s2.world.seed);
  for (let [i, k, by] of e.effects0 || []) change(L, s2, e, i, k, by);
  delete e.plan, delete e.effects0, L.serial++, L.history.push(e), L.stage = null, pick2 && (L.note = id2);
}

// src/game/competition/reports.js
function enterStats(s2, f, result) {
  for (let [c, rows3] of Object.entries(result.appearances || {}))
    if ([f.home, f.away].includes(+c))
      for (let [shirt, [goals, assists]] of Object.entries(rows3)) {
        let uid = personId(s2, +c, +shirt);
        if (!uid) continue;
        let row2 = s2.stats[uid] ??= { games: 0, goals: 0, assists: 0, teams: {} }, stint = row2.teams[c] ??= { games: 0, goals: 0, assists: 0, no: +shirt };
        for (let item of [row2, stint])
          item.games++, item.goals += goals, item.assists += assists;
      }
}
function archive(s2, rows3, champion) {
  let stats = Object.entries(s2.stats).flatMap(([id2, v]) => Object.entries(v.teams).map(([c, t]) => [id2, +c, t.no, t.games, t.goals, t.assists])), matches = s2.weeks.flatMap((w) => w.games.filter((g) => g.result).map((g) => [g.id, g.home, g.away, g.result.home, g.result.away, g.result.penaltyWinner ?? null]));
  return {
    season: s2.season,
    rank: rows3.findIndex((t) => t.club === s2.club) + 1,
    league: rows3[0].club,
    cup: champion,
    best: s2.best,
    table: rows3,
    matches,
    stats,
    news: s2.news.filter((n) => n.c === s2.club),
    decisions: s2.inbox.filter((m) => m.answer).map((m) => [m.title, m.answer]),
    coaches: s2.world.clubs.map((t) => s2.world.changes?.find((e) => e.season === s2.season && e.c === t.id)?.prior || t.boss),
    balances: s2.world.clubs.map((t) => t.balance)
  };
}

// src/game/competition/schedule.js
function createSeasonSchedule(clubs2, random2) {
  if (clubs2.length !== 10 || new Set(clubs2).size !== 10 || clubs2.some((id2) => id2 == null))
    throw new Error("\u4E00\u4E2A\u8D5B\u5B63\u9700\u8981\u5341\u652F\u4E0D\u540C\u7684\u7403\u961F");
  return { leagueRounds: leagueSchedule(clubs2), cupOpening: cupOpeningDraw(clubs2, random2) };
}
function leagueSchedule(clubs2) {
  let ring = [...clubs2], firstLeg = [];
  for (let round = 0; round < clubs2.length - 1; round++) {
    let fixtures = [];
    for (let i = 0; i < clubs2.length / 2; i++) {
      let left = ring[i], right = ring[ring.length - 1 - i];
      fixtures.push(i === 0 && round % 2 ? [right, left] : [left, right]);
    }
    firstLeg.push(fixtures), ring.splice(1, 0, ring.pop());
  }
  return firstLeg.concat(firstLeg.map((round) => round.map(([home2, away]) => [away, home2])));
}
function cupOpeningDraw(clubs2, random2) {
  let draw2 = [...clubs2];
  for (let i = draw2.length - 1; i > 0; i--) {
    let j = Math.floor(random2() * (i + 1));
    [draw2[i], draw2[j]] = [draw2[j], draw2[i]];
  }
  let byes = 2 ** Math.ceil(Math.log2(draw2.length)) - draw2.length, opening = [];
  for (let i = 0; i < byes; i++) opening.push([draw2.pop(), null]);
  for (; draw2.length; ) opening.push([draw2.pop(), draw2.pop()]);
  for (let i = opening.length - 1; i > 0; i--) {
    let j = Math.floor(random2() * (i + 1));
    [opening[i], opening[j]] = [opening[j], opening[i]];
  }
  return opening;
}

// src/game/competition/season.js
var CLUBS = ["\u6D77\u6E2F\u57CE", "\u6C5F\u5357\u8054", "\u5C71\u57CE\u7ADE\u6280", "\u5317\u5DDD", "\u6EE8\u6D77\u84DD\u661F", "\u677E\u6797", "\u6CB3\u897F\u8054", "\u5357\u5CAD", "\u4E1C\u6E56\u57CE", "\u897F\u6E7E"], CUP = ["\u676F\u8D5B\u8D44\u683C\u8D5B", "\u676F\u8D5B\u516B\u5F3A", "\u676F\u8D5B\u534A\u51B3\u8D5B", "\u676F\u8D5B\u51B3\u8D5B"];
var defaultPlan = () => ({ formation: 0, starters: Array.from({ length: 11 }, (_, i) => i + 1), order: "attack", lane: "balanced" }), cupDates = /* @__PURE__ */ new Map([[2, 0], [6, 1], [12, 2], [18, 3]]);
function createSeason(club2, random2 = Math.random, previous = null, options = {}) {
  if (!Number.isInteger(club2) || !CLUBS[club2] || previous && (previous.club !== club2 || currentWeek(previous))) throw Error("\u6559\u7EC3\u4E0E\u7403\u961F\u7ED1\u5B9A");
  if (previous && (blocked(previous) || waiting(ensureCareer(previous)))) throw Error("\u8BF7\u5148\u5904\u7406\u6536\u4EF6\u7BB1");
  let draw2 = createSeasonSchedule(CLUBS.map((_, i) => i), random2), weeks = [], make = (kind, round, pairs) => ({ kind, round, games: pairs.map(([home2, away], i) => ({ id: kind + "-" + round + "-" + i, home: home2, away, result: null })) });
  draw2.leagueRounds.forEach((pairs, i) => {
    weeks.push(make("league", i + 1, pairs)), cupDates.has(i + 1) && weeks.push(make("cup", cupDates.get(i + 1), i === 1 ? draw2.cupOpening : []));
  });
  let world = previous ? structuredClone(previous.world) : buildWorld(CLUBS, club2, options), s2 = {
    schema: 6,
    session: previous?.session,
    revision: previous?.revision || 0,
    world,
    stats: {},
    strength: CLUBS.map((_, i) => strength({ world }, i)),
    manager: initCoach(previous?.manager),
    season: (previous?.season || 0) + 1,
    club: club2,
    weeks,
    plan: previous ? structuredClone(previous.plan) : defaultPlan(),
    discipline: previous ? Object.fromEntries(Object.entries(previous.discipline).filter(([, v]) => v.ban > 0).map(([k, v]) => [k, { ban: v.ban, yellow: 0 }])) : {},
    history: previous ? [...previous.history, archive(previous, table(previous), cupWinner(previous))] : []
  };
  return previous?.life && (s2.life = structuredClone(previous.life)), openYear(s2), refreshGoals(s2), beginCareer(s2, previous), s2.strength = CLUBS.map((_, i) => strength(s2, i)), s2;
}
var label = (w) => w.kind === "cup" ? CUP[w.round] : "\u8054\u8D5B\u7B2C " + w.round + " \u8F6E", currentWeek = (s2) => s2.weeks.find((w) => !w.games.length || w.games.some((f) => f.away !== null && !f.result)), winner = (f) => f.away === null ? f.home : f.result.home === f.result.away ? f.result.penaltyWinner : f.result.home > f.result.away ? f.home : f.away, cupWinner = (s2) => {
  let f = s2.weeks.at(-1).games[0];
  return f?.result ? winner(f) : null;
};
function standingsRow(club2) {
  return { club: club2, played: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0 };
}
function tally(row2, scored, conceded) {
  row2.played++, row2.gf += scored, row2.ga += conceded, scored > conceded ? (row2.w++, row2.pts += 3) : scored === conceded ? (row2.d++, row2.pts++) : row2.l++;
}
function compareRecord(a, b) {
  return b.pts - a.pts || b.gf - b.ga - (a.gf - a.ga) || b.gf - a.gf;
}
function table(s2) {
  let played = s2.weeks.filter((w) => w.kind === "league").flatMap((w) => w.games.filter((f) => f.result)), rows3 = CLUBS.map((_, club2) => standingsRow(club2));
  for (let { home: home2, away, result } of played)
    tally(rows3[home2], result.home, result.away), tally(rows3[away], result.away, result.home);
  rows3.sort(compareRecord);
  let ranked = [];
  for (let start = 0; start < rows3.length; ) {
    let end = start + 1;
    for (; end < rows3.length && compareRecord(rows3[start], rows3[end]) === 0; ) end++;
    let group2 = rows3.slice(start, end);
    if (group2.length > 1) {
      let peers = new Map(group2.map((r) => [r.club, standingsRow(r.club)]));
      for (let { home: home2, away, result } of played)
        !peers.has(home2) || !peers.has(away) || (tally(peers.get(home2), result.home, result.away), tally(peers.get(away), result.away, result.home));
      group2.sort((a, b) => compareRecord(peers.get(a.club), peers.get(b.club)) || b.w - a.w || a.club - b.club);
    }
    ranked.push(...group2), start = end;
  }
  return ranked;
}
var key = (s2, kind, club2, num) => kind + "/" + personId(s2, club2, num), card = (s2, kind, club2, num) => s2.discipline[key(s2, kind, club2, num)] ?? s2.discipline[[kind, club2, num].join("/")];
function recordResult(s2, id2, result) {
  let w = currentWeek(s2), f = w?.games.find((g) => g.id === id2);
  if (blocked(s2) || waiting(s2) || s2.draft?.active || !f || f.away === null || f.result) return !1;
  if (![result.home, result.away].every((n) => Number.isInteger(n) && n >= 0)) throw Error("\u6BD4\u5206\u65E0\u6548");
  if (w.kind === "cup" && result.home === result.away && ![f.home, f.away].includes(result.penaltyWinner)) throw Error("\u676F\u8D5B\u9700\u8981\u51B3\u51FA\u80DC\u8D1F");
  ensureCareer(s2), checkEligible(s2, w, f);
  for (let club2 of [f.home, f.away]) {
    for (let num = 1; num <= 18; num++) {
      let d = card(s2, w.kind, club2, num);
      d?.ban && d.ban--;
    }
    for (let [n, card3] of Object.entries(result.cards?.[club2] || {})) {
      let d = s2.discipline[key(s2, w.kind, club2, n)] ??= { yellow: 0, ban: 0 };
      ["red", "secondYellow", "yellowAndRed"].includes(card3) && d.ban++, (card3 === "yellow" || card3 === "yellowAndRed") && w.kind === "league" && ++d.yellow === 5 && (d.ban++, d.yellow = 0);
    }
  }
  let { energy, appearances, ...matchResult } = result;
  enterStats(s2, f, result);
  for (let club2 of [f.home, f.away])
    for (let [num, value] of Object.entries(energy?.[club2] ?? {}))
      Number.isFinite(value) && ((s2.energy ??= {})[personId(s2, club2, num)] = { day: matchDay(w), value: Math.max(0, Math.min(100, value)) });
  if (matchResult.report) {
    let { goals, counts } = matchResult.report;
    f.report = { counts, goals: goals.map(([r, c, n, a, b, kind, actor]) => [r, c, n ? personId(s2, actor, n) : null, a, b, kind]) }, delete matchResult.report;
  }
  f.result = matchResult, f.lineups = {};
  for (let c of [f.home, f.away])
    f.lineups[c] = Object.entries(appearances?.[c] || {}).map(([n, v]) => [personId(s2, c, +n), ...v]), experience(s2, c, f.lineups[c].map((row2) => row2[0])), teamCare(s2, c, f.lineups[c].map((row2) => row2[0]));
  if (w.kind === "cup" && w.round < 3 && w.games.every((g) => g.away === null || g.result)) {
    let next2 = s2.weeks.find((n) => n.kind === "cup" && n.round === w.round + 1), entrants = w.games.map(winner);
    next2.games = [];
    for (let i = 0; i < entrants.length; i += 2) next2.games.push({ id: "cup-" + next2.round + "-" + i / 2, home: entrants[i], away: entrants[i + 1], result: null });
  }
  return noteMatch(s2, w, f), w.kind === "league" && w.round === 18 && w.games.every((g) => g.result) && closeLeague(s2), w.kind === "cup" && w.round === 3 && closeCup(s2), finishFixture(s2, w, f), afterGame(s2, w, f, table, currentWeek(s2)), currentWeek(s2) !== w && (restoreCover(s2, w), closeRound(s2, w), storyRound(s2, w, table(s2)), chapters(s2, w, table(s2))), currentWeek(s2) || (endLifeYear(s2), seasonEnd(s2, table(s2))), !0;
}
function noteMatch(s2, w, f) {
  if (!f.result || ![f.home, f.away].includes(s2.club)) return;
  let home2 = f.home === s2.club, opponent = home2 ? f.away : f.home, r = f.result, a = home2 ? r.home : r.away, b = home2 ? r.away : r.home, deficit = home2 ? r.homeDeficit : r.awayDeficit;
  a > b && deficit >= 3 && remember(
    s2,
    "turnaround",
    label(w) + "\uFF0C\u4E00\u5EA6\u843D\u540E " + deficit + " \u7403\uFF0C\u6700\u7EC8 " + a + "\u2013" + b + " \u51FB\u8D25" + CLUBS[opponent],
    f.id
  );
}
function closeLeague(s2) {
  let rows3 = table(s2);
  if (rows3.some((r) => r.played !== 18)) return;
  let i = rows3.findIndex((r) => r.club === s2.club), me = rows3[i], rank = powerRank(s2, s2.club), mid = table({ weeks: s2.weeks.filter((w) => w.kind === "league" && w.round <= 9) }).findIndex((r) => r.club === s2.club) + 1;
  mid >= 9 && i < 5 && remember(s2, "recovery", "\u534A\u7A0B\u7B2C " + mid + " \u540D\uFF0C\u6700\u7EC8\u5347\u81F3\u7B2C " + (i + 1) + " \u540D"), i === 0 && (remember(s2, "champ", me.pts + " \u5206\uFF0C" + me.w + " \u80DC " + me.d + " \u5E73 " + me.l + " \u8D1F"), rank >= 8 && remember(s2, "dark", "\u5F00\u5B63\u9635\u5BB9\u5B9E\u529B\u7B2C " + rank + " \u540D\uFF0C\u8D5B\u5B63\u672B\u767B\u9876"), me.l || remember(s2, "unbeaten", "18 \u8F6E\u8054\u8D5B\u4FDD\u6301\u4E0D\u8D25")), s2.best = coachOfYear(s2, rows3), s2.bestName = s2.world.people[s2.world.clubs[s2.best].boss].name, s2.best === s2.club && remember(s2, "best", "\u5F00\u5B63\u5B9E\u529B\u7B2C " + rank + " \u540D\uFF0C\u8054\u8D5B\u7B2C " + (i + 1) + " \u540D");
}
function closeCup(s2) {
  if (cupWinner(s2) !== s2.club) return;
  let f = s2.weeks.at(-1).games[0], r = f.result, final2 = "\u51B3\u8D5B " + CLUBS[f.home] + " " + r.home + "\u2013" + r.away + " " + CLUBS[f.away];
  remember(s2, "cup", final2 + (r.penalties ? "\uFF0C\u70B9\u7403 " + r.penalties.join("\u2013") : "")), table(s2)[0].club === s2.club && remember(s2, "double", "\u540C\u4E00\u8D5B\u5B63\u8D62\u5F97\u8054\u8D5B\u548C\u676F\u8D5B");
}
function ensureCareer(s2) {
  if (!s2?.career63) throw Error("\u8BF7\u4F7F\u7528 V6.3 \u7684\u751F\u6DAF\u5B58\u6863\u3002\u65E7\u751F\u6DAF\u53EF\u5728\u539F\u7248\u7EE7\u7EED\uFF0C\u8FDB\u5EA6\u4E0D\u4F1A\u88AB\u8986\u76D6\u3002");
  return s2;
}

// src/game/competition/club-dialog.js
var esc = (v) => String(v ?? "").replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;"), money = (k) => (k / 10).toLocaleString("zh-CN", { maximumFractionDigits: 1 }) + " \u4E07", mark2 = (c, small = "") => '<span class="shield ' + small + '" style="--h:' + ([153, 208, 22, 267, 189, 115, 348, 181, 220, 40][c] ?? 150) + '">' + CLUBS[c].slice(0, 1) + "</span>", orders = { attack: "\u9AD8\u4F4D\u538B\u8FEB", possession: "\u63A7\u7403\u6E17\u900F", wing: "\u8FB9\u8DEF\u8FDB\u653B", counter: "\u9632\u5B88\u53CD\u51FB", defend: "\u4F4E\u4F4D\u56FA\u5B88" }, lanes = { balanced: "\u5E73\u8861", left: "\u5DE6\u8DEF", center: "\u4E2D\u8DEF", right: "\u53F3\u8DEF" }, opts = (items, key3) => Object.entries(items).map(([v, t]) => '<option value="' + v + '" ' + (String(key3) === v ? "selected" : "") + ">" + esc(t) + "</option>").join(""), select = (name, items, key3) => '<select aria-label="' + name + '" data-pick="' + name + '">' + opts(items, key3) + "</select>", btn = (action, title, cls = "", attrs = "") => '<button type="button" data-do="' + action + '" class="' + cls + '" ' + attrs + ">" + title + "</button>", card2 = (title, body, aside = "") => '<section><div class="line"><h3>' + title + "</h3>" + aside + "</div>" + body + "</section>", grid = (head2, rows3) => '<div class="table"><table><thead><tr>' + head2.map((h) => "<th>" + h + "</th>").join("") + "</tr></thead><tbody>" + rows3.join("") + "</tbody></table></div>", row = (values, on) => '<tr class="' + (on ? "mine" : "") + '">' + values.map((v) => "<td>" + v + "</td>").join("") + "</tr>";

// src/game/competition/life-view.js
var clock = (e) => dateLabel({ season: e.year }, e.day), names = (L, a) => esc(L.people[a]?.name);
function effects(L, e) {
  return e.effects.map((v) => '<span class="life-delta">' + names(L, v.a) + " \xD7 " + names(L, v.b) + "\u3000" + esc(v.was) + " \u2192 " + esc(v.now) + "</span>").join("");
}
function story(L, e, history = !1) {
  let heading = e.prev ? '<div class="life-cause">\u524D\u60C5\u3000' + esc([L.history[e.prev - 1]?.title, L.history[e.prev - 1]?.answer, L.history[e.prev - 1]?.follow || L.history[e.prev - 1]?.result].filter(Boolean).join("\u3000\xB7\u3000")) + "</div>" : e.contextText ? '<div class="life-cause">' + esc(e.contextText) + "</div>" : "", lines = e.paras ? spoken(e) : e.lines.map((l) => {
    let i = l.indexOf("\uFF1A\u201C");
    return i < 0 ? "<p>" + esc(l) + "</p>" : '<p class="life-quote"><b>' + esc(l.slice(0, i)) + "</b>" + esc(l.slice(i + 1)) + "</p>";
  }).join("");
  return heading + lines + (history && !e.choices.length ? effects(L, e) : "") + (history && e.choices.length ? '<p class="life-choice">\u4F60\u7684\u51B3\u5B9A\u3000' + esc(e.answer) + "</p><p>" + esc(e.result) + "</p>" + effects(L, e) + (e.follow ? '<p class="life-follow">' + (e.followDay != null ? dateLabel({ season: e.year }, e.followDay) + "\u3000" : "") + esc(e.follow) + "</p>" : "") + "<details><summary>\u5F53\u65F6\u7684\u5176\u4ED6\u9009\u9879</summary>" + e.choices.filter((x) => x !== e.answer).map((x) => "<p>" + esc(x) + "</p>").join("") + "</details>" : "");
}
function lifeLog(s2) {
  let L = s2.life;
  return '<section class="life-log"><div class="line"><h3>\u6267\u6559\u624B\u8BB0 \xB7 ' + (L?.history?.length || 0) + " \u4EF6\u5F80\u4E8B</h3>" + btn("exportLife", "\u5BFC\u51FA\u5168\u90E8\u6587\u6848") + "</div>" + (L?.history.length ? L.history.slice().reverse().map((e) => "<details><summary><small>\u7B2C " + e.year + " \u5B63\u3000" + clock(e) + "</small><strong>" + esc(e.title) + "</strong>\u3000" + names(L, e.a) + (L.people[e.b] ? " \xB7 " + names(L, e.b) : "") + "</summary>" + story(L, e, !0) + "</details>").join("") : "<p>\u63A8\u8FDB\u65E5\u5386\u65F6\uFF0C\u7403\u5458\u548C\u4FF1\u4E50\u90E8\u4F1A\u4E3B\u52A8\u6765\u627E\u4F60\u3002\u51B3\u5B9A\u4E0E\u7ED3\u679C\u4F1A\u4FDD\u5B58\u5728\u8FD9\u91CC\u3002</p>") + "</section>";
}
function alertBar(s2) {
  let L = s2.life;
  if (!L || s2.draft.active) return "";
  let bars = plans(s2).map((v) => '<div class="life-bar ' + (v.final ? "urgent" : "") + '"><div><small>' + (v.out ? "\u4EBA\u5458\u5B89\u6392" : v.final ? "\u6700\u540E\u4E00\u6B21\u673A\u4F1A \xB7 \u5C1A\u672A\u5B89\u6392\u9996\u53D1" : "\u51FA\u573A\u627F\u8BFA \xB7 \u8FD8\u5269 " + v.left + " \u573A\u6709\u6548\u6BD4\u8D5B") + "</small><b>" + esc(v.name) + "\u3000" + esc(v.message) + "</b></div></div>");
  for (let id2 of L.badges || []) {
    let e = L.history[id2 - 1];
    bars.push('<div class="life-bar"><b>\u8D5B\u540E\u6838\u5BF9\u3000' + esc(e.follow) + "</b>" + btn("ackLife", "\u77E5\u9053\u4E86") + "</div>");
  }
  return bars.join("");
}
function popup(s2) {
  let L = s2.life;
  if (!L) return "";
  if (L.stage) return chapterView(L, L.stage);
  let e = L.note ? L.history[L.note - 1] : L.queue[0];
  if (!e) return "";
  let done = !!L.note, details = e.k === "\u673A\u4F1A" ? "\u4EE5\u5B9E\u9645\u51FA\u573A\u4E3A\u51C6\uFF0C\u9996\u53D1\u548C\u66FF\u8865\u767B\u573A\u5747\u53EF\u3002\u8054\u8D5B\u548C\u676F\u8D5B\u90FD\u7B97\uFF0C\u505C\u8D5B\u548C\u8F6E\u7A7A\u987A\u5EF6\u3002\u4EC5\u8FDB\u5165\u540D\u5355\u4E0D\u7B97\u3002" : e.k === "\u7EED\u7EA6" ? "\u4E3E\u8350\u4F1A\u7ACB\u5373\u9001\u8FBE\u8463\u4E8B\u4F1A\uFF0C\u80FD\u5426\u7EED\u7EA6\u8FD8\u8981\u53CC\u65B9\u540C\u610F\u3002" : e.k === "\u8F6C\u4F1A" ? "\u9012\u4EA4\u8BF7\u6C42\u4F1A\u7ACB\u5373\u5F97\u5230\u8463\u4E8B\u4F1A\u7B54\u590D\u3002\u6279\u51C6\u540E\u7403\u5458\u5728\u5408\u540C\u5C4A\u6EE1\u65F6\u79BB\u961F\u3002" : "";
  return '<dialog id="life-scene" aria-labelledby="life-title"><article><div class="life-top"><small>' + clock(e) + "\u3000\xB7\u3000" + (done ? "\u5904\u7406\u7ED3\u679C" : "\u9700\u8981\u4F60\u51B3\u5B9A") + "</small><small>" + (e.paras ? esc(e.fixture) : esc(e.role) + "\u3000" + names(L, e.u)) + '</small></div><h2 id="life-title">' + esc(e.title) + "</h2>" + (done ? '<p class="life-choice">\u4F60\u7684\u51B3\u5B9A\u3000' + esc(e.answer) + "</p><p>" + esc(e.result) + "</p>" + effects(L, e) + '<div class="life-buttons">' + btn("lifeOk", L.queue.length ? "\u5904\u7406\u4E0B\u4E00\u4EF6\u4E8B" : "\u8FD4\u56DE\u529E\u516C\u5BA4", "primary") + "</div>" : story(L, e) + (details ? '<p class="life-help">' + details + "</p>" : "") + '<div class="life-buttons">' + e.choices.map((x, i) => btn("lifeReply/" + e.id + "/" + i, "<i>0" + (i + 1) + "</i>" + esc(x))).join("") + "</div>") + "</article></dialog>";
}
function exportHistory(s2) {
  let L = s2.life, lines = (L?.history || []).map((e) => ["\u7B2C" + e.year + "\u5B63\u3000" + clock(e) + "\u3000" + e.title, "\u53C2\u4E0E\u4EBA\u3000" + e.actors.map((a2) => L.people[a2]?.name).join("\u3001"), e.prev ? "\u524D\u60C5\u3000" + L.history[e.prev - 1]?.title : "", e.contextText, ...e.lines, ...e.choices.map((a2, i) => i + 1 + "\u3000" + a2), "\u51B3\u5B9A\u3000" + e.answer, "\u7ED3\u679C\u3000" + e.result, ...e.effects.map((v) => L.people[v.a].name + "\u4E0E" + L.people[v.b].name + "\u3000" + v.was + " \u2192 " + v.now), e.follow, (e.checks || []).map(([d, g]) => dateLabel({ season: e.year }, d) + (g ? " \u5DF2\u51FA\u573A" : " \u672A\u767B\u573A")).join("\u3000")].filter(Boolean).join(`
`)), a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob(["\uFEFF" + lines.join(`

`)], { type: "text/plain;charset=utf-8" })), a.download = "\u6559\u7EC3\u624B\u8BB0-\u7B2C" + s2.season + "\u5B63.txt", a.click(), setTimeout(() => URL.revokeObjectURL(a.href), 3e3);
}
function spoken(e) {
  return e.paras.map((v) => typeof v == "string" ? "<p>" + esc(v) + "</p>" : '<div class="speech">' + (v.portrait ? '<canvas width="112" height="112" data-head="' + esc(v.portrait) + '" aria-hidden="true"></canvas>' : "") + "<div><b>" + esc(v.name) + "</b><p>" + esc(v.text) + "</p></div></div>").join("");
}
function chapterView(L, e) {
  let q = e.follow ? L.history[e.follow - 1] : e, next2 = btn("chapter/" + q.id + "/0", "\u7EE7\u7EED", "primary");
  return '<dialog id="life-scene" aria-labelledby="life-title"><article class="chapter"><div class="life-top"><small>' + esc(e.stamp) + "</small><small>" + esc(e.fixture) + '</small></div><h2 id="life-title">' + esc(q.title) + (e.follow ? " \xB7 \u540E\u7EED" : "") + "</h2>" + (e.follow ? '<div class="life-cause">\u4E0A\u6B21\u3000' + esc(q.recall) + (q.reminder ? "<br>" + esc(q.reminder) : "") + "<details><summary>\u56DE\u770B\u5F53\u65F6\u7684\u5BF9\u8BDD</summary>" + spoken(q) + "</details><br>\u4F60\u7684\u51B3\u5B9A\u3000" + esc(q.answer) + "<br>" + esc(q.result) + "</div>" + (e.paras?.length ? spoken(e) : "<p>" + esc(e.text) + "</p>") + effects(L, q) + '<div class="life-buttons">' + next2 + "</div>" : (q.recall ? '<div class="life-cause">' + esc(q.recall) + "</div>" : "") + spoken(q) + '<div class="life-buttons">' + (q.choices.length ? q.choices.map((v, j) => btn("chapter/" + q.id + "/" + j, esc(v))).join("") : next2) + "</div>") + "</article></dialog>";
}

// src/game/data/player-data.js
var data = {
  version: "v553-entities-1",
  entities: PLAYER_ENTITIES,
  initialFormation: [[0, 4], [2, 1], [2, 3], [2, 5], [2, 7], [5, 4], [6, 2], [6, 6], [9, 1], [10, 4], [9, 7]],
  initialRoles: ["\u95E8\u5C06", "\u5DE6\u540E\u536B", "\u4E2D\u536BA", "\u4E2D\u536BB", "\u53F3\u540E\u536B", "\u540E\u8170", "\u5DE6\u4E2D\u573A", "\u53F3\u4E2D\u573A", "\u5DE6\u8FB9\u950B", "\u4E2D\u950B", "\u53F3\u8FB9\u950B"],
  // Fictional names identify people independently of their shirt number and assigned role.
  names: PLAYER_ENTITIES.map((team2) => team2.map((e) => e.name)),
  legacyBenchProfiles: [
    [89, 72, 75, 80, 50, 10],
    [85, 82, 77, 56, 72, 10],
    [84, 74, 85, 66, 56, 10],
    [82, 66, 66, 36, 79, 10],
    [86, 56, 56, 34, 45, 82]
  ],
  benchRoles: ["\u66FF\u8865\u524D\u950B", "\u66FF\u8865\u4E2D\u573A", "\u66FF\u8865\u8FB9\u950B", "\u66FF\u8865\u540E\u536B", "\u66FF\u8865\u95E8\u5C06"],
  benchTendencies: PLAYER_ENTITIES[0].slice(11).map((e) => ({ ...e.tendency })),
  legacySkillProfiles: [
    [86, 58, 60, 38, 48, 86],
    [78, 64, 65, 35, 72, 12],
    [76, 60, 64, 34, 80, 10],
    [77, 62, 66, 36, 78, 10],
    [79, 65, 63, 38, 71, 12],
    [82, 78, 74, 50, 77, 12],
    [78, 78, 76, 58, 69, 10],
    [79, 73, 74, 62, 71, 10],
    [77, 69, 79, 78, 50, 10],
    [75, 72, 81, 84, 45, 10],
    [76, 71, 78, 79, 48, 10]
  ],
  tendencies: PLAYER_ENTITIES[0].slice(0, 11).map((e) => ({ ...e.tendency })),
  formations: [
    {
      name: "4-3-3",
      cells: [[0, 4], [2, 1], [2, 3], [2, 5], [2, 7], [5, 4], [6, 2], [6, 6], [9, 1], [10, 4], [9, 7]],
      roles: ["\u95E8\u5C06", "\u5DE6\u540E\u536B", "\u4E2D\u536BA", "\u4E2D\u536BB", "\u53F3\u540E\u536B", "\u540E\u8170", "\u5DE6\u4E2D\u573A", "\u53F3\u4E2D\u573A", "\u5DE6\u8FB9\u950B", "\u4E2D\u950B", "\u53F3\u8FB9\u950B"]
    },
    {
      name: "4-4-2",
      cells: [[0, 4], [2, 1], [2, 3], [2, 5], [2, 7], [5, 2], [5, 4], [5, 6], [6, 4], [9, 3], [9, 5]],
      roles: ["\u95E8\u5C06", "\u5DE6\u540E\u536B", "\u4E2D\u536BA", "\u4E2D\u536BB", "\u53F3\u540E\u536B", "\u5DE6\u524D\u536B", "\u4E2D\u573AA", "\u4E2D\u573AB", "\u53F3\u524D\u536B", "\u524D\u950BA", "\u524D\u950BB"]
    },
    {
      name: "3-5-2",
      cells: [[0, 4], [2, 2], [2, 4], [2, 6], [5, 1], [5, 3], [5, 5], [5, 7], [7, 4], [9, 3], [9, 5]],
      roles: ["\u95E8\u5C06", "\u4E2D\u536BA", "\u4E2D\u536BB", "\u4E2D\u536BC", "\u5DE6\u7FFC\u536B", "\u4E2D\u573AA", "\u4E2D\u573AB", "\u53F3\u7FFC\u536B", "\u524D\u8170", "\u524D\u950BA", "\u524D\u950BB"]
    },
    {
      name: "4-2-3-1",
      cells: [[0, 4], [2, 1], [2, 3], [2, 5], [2, 7], [4, 3], [4, 5], [7, 2], [7, 4], [7, 6], [10, 4]],
      roles: ["\u95E8\u5C06", "\u5DE6\u540E\u536B", "\u4E2D\u536BA", "\u4E2D\u536BB", "\u53F3\u540E\u536B", "\u540E\u8170A", "\u540E\u8170B", "\u5DE6\u653B\u51FB\u4E2D\u573A", "\u524D\u8170", "\u53F3\u653B\u51FB\u4E2D\u573A", "\u4E2D\u950B"]
    },
    {
      name: "4-1-4-1",
      cells: [[0, 4], [2, 1], [2, 3], [2, 5], [2, 7], [4, 4], [6, 1], [6, 3], [6, 5], [6, 7], [10, 4]],
      roles: ["\u95E8\u5C06", "\u5DE6\u540E\u536B", "\u4E2D\u536BA", "\u4E2D\u536BB", "\u53F3\u540E\u536B", "\u540E\u8170", "\u5DE6\u524D\u536B", "\u4E2D\u573AA", "\u4E2D\u573AB", "\u53F3\u524D\u536B", "\u4E2D\u950B"]
    },
    {
      name: "5-4-1",
      cells: [[0, 4], [2, 0], [2, 2], [2, 4], [2, 6], [2, 8], [5, 1], [5, 3], [5, 5], [5, 7], [10, 4]],
      roles: ["\u95E8\u5C06", "\u5DE6\u540E\u536B", "\u4E2D\u536BA", "\u4E2D\u536BB", "\u4E2D\u536BC", "\u53F3\u540E\u536B", "\u5DE6\u524D\u536B", "\u4E2D\u573AA", "\u4E2D\u573AB", "\u53F3\u524D\u536B", "\u4E2D\u950B"]
    },
    {
      name: "4-2-2-2",
      cells: [[0, 4], [2, 1], [2, 3], [2, 5], [2, 7], [4, 3], [4, 5], [7, 2], [7, 6], [10, 3], [10, 5]],
      roles: ["\u95E8\u5C06", "\u5DE6\u540E\u536B", "\u4E2D\u536BA", "\u4E2D\u536BB", "\u53F3\u540E\u536B", "\u540E\u8170A", "\u540E\u8170B", "\u5DE6\u524D\u536B", "\u53F3\u524D\u536B", "\u524D\u950BA", "\u524D\u950BB"]
    },
    {
      name: "3-4-3",
      cells: [[0, 4], [2, 2], [2, 4], [2, 6], [5, 1], [5, 3], [5, 5], [5, 7], [9, 1], [10, 4], [9, 7]],
      roles: ["\u95E8\u5C06", "\u4E2D\u536BA", "\u4E2D\u536BB", "\u4E2D\u536BC", "\u5DE6\u524D\u536B", "\u4E2D\u573AA", "\u4E2D\u573AB", "\u53F3\u524D\u536B", "\u5DE6\u8FB9\u950B", "\u4E2D\u950B", "\u53F3\u8FB9\u950B"]
    },
    {
      name: "3-4-2-1",
      cells: [[0, 4], [2, 2], [2, 4], [2, 6], [5, 1], [5, 3], [5, 5], [5, 7], [8, 2], [8, 6], [10, 4]],
      roles: ["\u95E8\u5C06", "\u4E2D\u536BA", "\u4E2D\u536BB", "\u4E2D\u536BC", "\u5DE6\u524D\u536B", "\u4E2D\u573AA", "\u4E2D\u573AB", "\u53F3\u524D\u536B", "\u5DE6\u653B\u51FB\u4E2D\u573A", "\u53F3\u653B\u51FB\u4E2D\u573A", "\u4E2D\u950B"]
    },
    {
      name: "5-3-2",
      cells: [[0, 4], [2, 0], [2, 2], [2, 4], [2, 6], [2, 8], [5, 2], [5, 4], [5, 6], [9, 3], [9, 5]],
      roles: ["\u95E8\u5C06", "\u5DE6\u540E\u536B", "\u4E2D\u536BA", "\u4E2D\u536BB", "\u4E2D\u536BC", "\u53F3\u540E\u536B", "\u5DE6\u4E2D\u573A", "\u4E2D\u573A", "\u53F3\u4E2D\u573A", "\u524D\u950BA", "\u524D\u950BB"]
    }
  ],
  attributes: PLAYER_ENTITIES[0].map((e) => [...e.attributes])
};
function freeze(value) {
  if (value && typeof value == "object") {
    for (let child of Object.values(value)) freeze(child);
    Object.freeze(value);
  }
  return value;
}
function validatePlayerData(d) {
  let errors = [], rating5 = (v, min, max) => Number.isFinite(v) && Number.isInteger(v) && v >= min && v <= max;
  if (!d || typeof d != "object") return { valid: !1, errors: ["\u7403\u5458\u6570\u636E\u5FC5\u987B\u662F\u5BF9\u8C61"] };
  for (let [field, width, min, max] of [["attributes", 12, 1, 10], ["legacySkillProfiles", 6, 1, 100], ["legacyBenchProfiles", 6, 1, 100]]) (!Array.isArray(d[field]) || !d[field].length || d[field].some((row2) => !Array.isArray(row2) || row2.length !== width || row2.some((v) => !rating5(v, min, max)))) && errors.push(field + ": \u80FD\u529B\u6A21\u677F\u7684\u957F\u5EA6\u6216\u8BC4\u5206\u65E0\u6548");
  for (let field of ["tendencies", "benchTendencies"]) (!Array.isArray(d[field]) || d[field].some((t) => !["balanced", "pass", "shoot", "dribble"].includes(t?.habit) || !["attack", "protect", "spread"].includes(t?.leading) || !Number.isFinite(t?.coachability) || t.coachability < 0 || t.coachability > 1)) && errors.push(field + ": \u504F\u597D\u6216\u670D\u4ECE\u6BD4\u4F8B\u65E0\u6548");
  let formation = (cells, roles) => Array.isArray(cells) && Array.isArray(roles) && cells.length === 11 && roles.length === 11 && roles.every((x) => typeof x == "string" && x.length > 0) && cells.every((c) => Array.isArray(c) && c.length === 2 && rating5(c[0], 0, 14) && rating5(c[1], 0, 8)) && new Set(cells.map((c) => c.join(","))).size === 11;
  return formation(d.initialFormation, d.initialRoles) || errors.push("\u521D\u59CB\u9635\u5BB9\u987B\u4E3A11\u4E2A\u5408\u6CD5\u4E14\u4E0D\u91CD\u53E0\u7684\u683C\u5B50"), (!Array.isArray(d.formations) || d.formations.length !== 10 || d.formations.some((f) => {
    if (typeof f.name != "string" || !formation(f.cells, f.roles)) return !0;
    let counts = f.name.split("-").map(Number), actual = [0, 0, 0];
    for (let role of f.roles.slice(1)) actual[role.includes("\u950B") ? 2 : /后卫|中卫/.test(role) ? 0 : 1]++;
    return counts.length < 3 || counts.length > 4 || counts[0] !== actual[0] || counts.slice(1, -1).reduce((a, b) => a + b, 0) !== actual[1] || counts.at(-1) !== actual[2];
  })) && errors.push("\u9635\u578B\u9884\u8BBE\u65E0\u6548\uFF1A\u524D\u4E2D\u540E\u573A\u4EBA\u6570\u5FC5\u987B\u4E0E\u9635\u578B\u540D\u79F0\u4E00\u81F4"), (d.tendencies?.length !== 11 || d.benchTendencies?.length !== 5 || d.benchRoles?.length !== 5 || d.legacyBenchProfiles?.length !== 5 || d.attributes?.length !== 16) && errors.push("\u9996\u53D1\u4E0E\u66FF\u8865\u6570\u636E\u957F\u5EA6\u4E0D\u4E00\u81F4"), (!Array.isArray(d.names) || d.names.length !== 2 || d.names.some((team2) => !Array.isArray(team2) || team2.length !== 16 || team2.some((name) => typeof name != "string" || !name.trim()))) && errors.push("\u4E24\u961F\u7403\u5458\u59D3\u540D\u5FC5\u987B\u5404\u670916\u4E2A"), { valid: errors.length === 0, errors };
}
var checkedData = validatePlayerData(data);
if (!checkedData.valid) throw new TypeError(checkedData.errors.join("; "));
var PLAYER_DATA = freeze(data);

// src/game/competition/retention.js
function suggestion(s2, w) {
  if (!w || s2.draft.active) return null;
  let level = club(s2).staff[0].level, pool2 = Array.from({ length: 16 }, (_, i) => i + 1).filter((n) => !ban(s2, w.kind, s2.club, n)), starters = [], roles = PLAYER_DATA.formations[s2.plan.formation].roles, rng2 = random(s2, "lineup" + w.kind + w.round + level), scores = new Map(pool2.map((n) => {
    let p = member(s2, s2.club, n);
    return [n, rating(p) + (availableEnergy(s2, w, s2.club, n) - 100) * (0.08 + 0.024 * level) + (rng2() - 0.5) * (11 - level)];
  }));
  for (let i = 0; i < 11; i++) {
    let g = i === 0 ? 0 : /卫/.test(roles[i]) ? 1 : /锋/.test(roles[i]) ? 3 : 2, options = pool2.filter((n) => keep(n) === (i === 0) && !starters.includes(n)), fit = (n) => scores.get(n) + (group(member(s2, s2.club, n)) === g ? 7 + level : 0);
    if (options.sort((a, b) => fit(b) - fit(a)), !options.length) return null;
    starters.push(options[0]);
  }
  return starters;
}

// src/game/competition/deals.js
var marketOpen = (s2) => !s2.draft.active && (s2.day < 0 || s2.day === 56 && s2.weeks[10].games.every((f) => f.result)), budget = (s2) => club(s2).budget - club(s2).spent, labels = { buy: "\u5F15\u8FDB", sell: "\u9001\u8D70", keep: "\u7559\u4F4F", replace: "\u6362\u4EBA", upgrade: "\u5347\u7EA7", retain: "\u7559\u4EFB" };
function preview(s2, action, id2, points = 0, out = "") {
  let t = club(s2), p = s2.world.people[id2], staff = ["upgrade", "replace", "retain"].includes(action);
  if (!p || !Object.hasOwn(labels, action) || s2.draft.active || !Number.isInteger(points) || points < 0 || points > s2.points) return { reason: "\u7533\u8BF7\u6216\u70B9\u6570\u65E0\u6548" };
  if (s2.requests.some((q) => q.id === id2 && q.action === action && q.window === (s2.day < 0 ? 1 : 2))) return { reason: "\u672C\u671F\u5DF2\u7533\u8BF7\u8FC7" };
  if (s2.cover?.length || s2.weeks.at(-1).games[0]?.result) return { reason: "\u6682\u4E0D\u80FD\u529E\u7406" };
  let n = t.shirts.indexOf(action === "buy" ? out : id2) + 1, a = s2.world.contracts[id2], other = a?.club;
  if (staff) {
    if (!t.staff.some((m) => m.id === id2)) return { reason: "\u5DF2\u79BB\u4EFB" };
    if (action === "retain" && p.retained === s2.season) return { reason: "\u5DF2\u786E\u8BA4\u7559\u4EFB" };
    if (action === "upgrade" && p.level >= 10) return { reason: "\u5DF2\u8FBE\u6700\u9AD8\u6C34\u5E73" };
  } else {
    if (!n || p.job !== "player" || retiring(s2, p) && action !== "sell") return { reason: "\u4EBA\u9009\u65E0\u6548\u6216\u5373\u5C06\u9000\u5F79" };
    if (action !== "keep" && !marketOpen(s2)) return { reason: "\u5B63\u524D\u4E0E\u7B2C\u4E5D\u8F6E\u7ED3\u675F\u540E\u529E\u7406\u8F6C\u4F1A" };
    if (action === "buy" && s2.requests.some((r) => r.ok && (r.out === id2 || r.id === id2 && r.action === "sell"))) return { reason: "\u672C\u5B63\u521A\u79BB\u961F\uFF0C\u4E0D\u4F1A\u7ACB\u5373\u56DE\u7B7E" };
    if (action === "buy" && (other === s2.club || other == null && !s2.world.free.includes(id2) || group(p) === 0 != (n === 1 || n === 16))) return { reason: "\u8BF7\u9009\u62E9\u76F8\u540C\u95E8\u5C06\u8D44\u683C\u7684\u79BB\u961F\u4EBA\u9009" };
    if (action === "keep" && a.until >= s2.season + 2) return { reason: "\u81F3\u5C11\u8FD8\u6709\u4E24\u4E2A\u5B8C\u6574\u8D5B\u5B63" };
  }
  let floor = staff ? action === "retain" ? 80 : 450 + p.level * 75 : action === "buy" ? other == null ? 0 : price(s2, p) : 0, reason = floor > budget(s2) ? "\u5269\u4F59\u9884\u7B97\u4E0D\u8DB3" : "", priority = staff ? 0.55 : action === "buy" ? clamp(0.6 + (rating(p) - rating(s2.world.people[out])) * 0.012, 0.23, 0.82) : action === "sell" ? 0.56 : 0.64;
  return { reason, priority: Math.min(1, priority + points * 0.025), floor, n, other, staff };
}
function request(s2, action, id2, points = 0, out = "") {
  let q = preview(s2, action, id2, points, out);
  if (q.reason) return !1;
  let { priority, floor, n, other, staff } = q, w = s2.world, t = club(s2), p = w.people[id2], rng2 = random(s2, "ask/" + action + "/" + id2 + "/" + (s2.day < 0 ? 1 : 2)), row2 = { id: id2, action, points, out, window: s2.day < 0 ? 1 : 2, day: s2.day, title: labels[action] + " \xB7 " + p.name, ok: !1, amount: 0 };
  s2.points -= points, s2.requests.push(row2);
  function end(detail, cost2 = 0, ok = !1) {
    if (row2.detail = detail, row2.ok = ok, row2.amount = cost2, cost2 && (t.spent += cost2, pay(t, s2.day, row2.title, -cost2)), ok && ["sell", "buy"].includes(action)) {
      let leaving = action === "buy" ? out : id2;
      for (let arc of s2.arcs.filter((q2) => !q2.done && q2.ids.includes(leaving)))
        arc.left = leaving, arc.leftName = w.people[leaving].name, memory(s2, leaving, "\u8F6C\u4F1A\u6253\u65AD\u4E86\u5F53\u65F6\u7684\u7EA6\u5B9A");
    }
    return note(s2, "request-" + s2.requests.length, row2.title, detail + "\u3002\u672C\u6B21\u4F7F\u7528 " + fmt(points) + " \u70B9\uFF0C\u672C\u5B63\u5269\u4F59 " + fmt(s2.points) + " \u70B9\u3002", null, { uid: id2 }), eventLog(s2, s2.club, "\u8463\u4E8B\u4F1A", id2, detail), row2;
  }
  if (rng2() > priority) return end("\u8463\u4E8B\u4F1A\u672A\u628A\u8FD9\u4EF6\u4E8B\u5217\u4E3A\u4F18\u5148\u4E8B\u9879");
  if (staff) {
    if (action === "retain")
      return p.retained = s2.season, t.staff[p.role] = p, end("\u7EED\u7559\u81F3\u4E0B\u8D5B\u5B63\uFF0C\u8463\u4E8B\u4F1A\u8D1F\u8D23\u5408\u540C", floor, !0);
    let level = action === "upgrade" ? Math.min(10, p.level + 1 + Math.floor(rng2() * 3)) : clamp(p.level + Math.floor(rng2() * 4) - 1, 1, 10), next2 = staffMember(s2, s2.club, p.role, level);
    return t.staff[p.role] = next2, p.job = "former", memory(s2, id2, "\u8463\u4E8B\u4F1A\u540C\u610F\u4E3B\u6559\u7EC3\u7684\u8C03\u6574\u8BF7\u6C42"), end(next2.name + " \u63A5\u4EFB" + staffRoles[p.role][0] + "\uFF0C\u6C34\u5E73 " + p.level + " \u2192 " + level, floor, !0);
  }
  if (action === "sell") {
    if (rng2() > 0.74) return end("\u8463\u4E8B\u4F1A\u5DF2\u6302\u724C\uFF0C\u4F46\u7403\u5458\u6CA1\u8C08\u62E2\u4E0B\u5BB6");
    let next2 = w.free.map((k) => w.people[k]).filter((v) => group(v) === group(p) && !retiring(s2, v)).sort((x, y) => rating(y) - rating(x))[0];
    if (!next2) return end("\u6CA1\u6709\u5408\u9002\u7684\u66FF\u8865\uFF0C\u8463\u4E8B\u4F1A\u6682\u505C\u653E\u4EBA");
    let salary2 = fairWage(s2, next2), cost2 = Math.max(0, salary2 - w.contracts[id2].wageK) * 18;
    return cost2 > budget(s2) ? end("\u66FF\u4EE3\u4EBA\u9009\u7684\u5DE5\u8D44\u8D85\u8FC7\u9884\u7B97\uFF0C\u6682\u505C\u529E\u7406") : (release(s2, p), sign(s2, s2.club, n, next2, salary2), memory(s2, id2, "\u534F\u5546\u79BB\u5F00" + t.name), memory(s2, next2.id, "\u63A5\u66FF" + p.name + "\u52A0\u5165" + t.name), end("\u53CC\u65B9\u540C\u610F\u89E3\u7EA6\uFF0C" + next2.name + " \u81EA\u7531\u52A0\u76DF\u8865\u7F3A", cost2, !0));
  }
  let a = w.contracts[id2], amount = Math.min(budget(s2), Math.round(floor * (1.02 + Math.min(0.25, points * 0.01)))), salary = Math.min(165, Math.round(fairWage(s2, p) * (1 + Math.min(0.18, points * 9e-3)))), cost = amount + Math.max(0, salary - (action === "keep" ? a : w.contracts[out]).wageK) * 18;
  if (cost > budget(s2)) return end("\u8463\u4E8B\u4F1A\u4F30\u7B97\u85AA\u8D44\u5DEE\u989D\u540E\u8D85\u51FA\u672C\u5E74\u9884\u7B97\uFF0C\u505C\u6B62\u8C08\u5224");
  if (action === "keep") {
    let z = stay(s2, p, s2.club);
    return rng2() > clamp(z.chance + (salary - fairWage(s2, p)) * 9e-3, 0, 0.99) ? end("\u672A\u8FBE\u6210\u7EED\u7EA6\u3002\u6548\u529B " + z.tenure + " \u5B63\uFF0C\u961F\u5185\u597D\u53CB " + z.close + " \u4EBA\uFF0C\u5E08\u751F\u5173\u7CFB " + z.relation) : (a.until = Math.max(s2.season + 2, a.until + 1), a.wageK = salary, memory(s2, id2, "\u6559\u7EC3\u70B9\u540D\u7559\u961F\uFF0C\u7B7E\u4E0B\u65B0\u5408\u540C"), end("\u7EED\u7EA6\u81F3\u7B2C " + a.until + " \u5B63\uFF0C\u5468\u85AA " + (salary / 10).toFixed(1) + " \u4E07", cost, !0));
  }
  if (other != null && rng2() > clamp(0.65 + (amount - floor) / Math.max(1, floor) - (rating(p) > 75 ? 0.2 : 0), 0.1, 0.93)) return end(club(s2, other).name + " \u62D2\u7EDD\u653E\u4EBA");
  let target2 = other == null ? 9 : club(s2, other).target, desire = clamp(0.65 + (target2 - t.target) * p.aim * 0.023 + (salary - fairWage(s2, p)) * (5 - p.aim) * 6e-3 - 0.045 * (other == null ? 0 : friends(s2, id2, other).length), 0.1, 0.96);
  if (rng2() > desire) return end(p.name + " \u62D2\u7EDD\u4E86\u5408\u540C\uFF0C" + (p.aim > 2 ? "\u4ED6\u66F4\u770B\u91CD\u4E89\u51A0\u524D\u666F" : "\u85AA\u8D44\u548C\u53BB\u5411\u6CA1\u8BA9\u4ED6\u5FC3\u52A8"));
  let old = w.people[out];
  if (other != null) {
    let seller = club(s2, other), m = seller.shirts.indexOf(id2) + 1, fill = w.free.map((k) => w.people[k]).find((v) => group(v) === group(p) && !retiring(s2, v));
    if (!fill) return end("\u5356\u65B9\u6CA1\u627E\u5230\u66FF\u4EE3\u4EBA\u9009\uFF0C\u8C08\u5224\u544A\u7EC8");
    sign(s2, other, m, fill, Math.min(a.wageK, fairWage(s2, fill))), pay(seller, s2.day, "\u8F6C\u51FA " + p.name, amount), memory(s2, fill.id, "\u52A0\u76DF" + seller.name + "\u63A5\u66FF" + p.name);
  }
  return release(s2, old), sign(s2, s2.club, n, p, salary, 3), memory(s2, out, "\u4E3A" + p.name + "\u817E\u51FA\u540D\u989D\uFF0C\u79BB\u5F00" + t.name, id2), memory(s2, id2, "\u4E3B\u6559\u7EC3\u70B9\u540D\u5F15\u8FDB\uFF0C\u52A0\u76DF" + t.name), end("\u7B7E\u4E0B" + p.name + "\uFF0C\u8F6C\u4F1A\u8D39 " + (amount / 10).toFixed(1) + " \u4E07\uFF0C\u5468\u85AA " + (salary / 10).toFixed(1) + " \u4E07\u3002" + old.name + " \u8FDB\u5165\u81EA\u7531\u5E02\u573A", cost, !0);
}

// src/game/data/portrait-samples.json
var portrait_samples_default = {
  teams: [
    [
      {
        source: "head-team-0.webp",
        sx: 32,
        sy: 21,
        sw: 254,
        sh: 302,
        anchorX: 0.6181,
        anchorY: 0.9768,
        fitScale: 0.8485
      },
      {
        source: "head-angle-samples.webp",
        sx: 725,
        sy: 22,
        sw: 723,
        sh: 679,
        anchorX: 0.61,
        anchorY: 0.9897,
        fitScale: 1
      },
      {
        source: "head-team-0.webp",
        sx: 600,
        sy: 25,
        sw: 289,
        sh: 300,
        anchorX: 0.699,
        anchorY: 0.9767,
        fitScale: 0.9754
      },
      {
        source: "head-team-0.webp",
        sx: 889,
        sy: 16,
        sw: 341,
        sh: 309,
        anchorX: 0.6364,
        anchorY: 0.9773,
        fitScale: 1
      },
      {
        source: "head-team-0.webp",
        sx: 22,
        sy: 323,
        sw: 269,
        sh: 322,
        anchorX: 0.6208,
        anchorY: 0.9783,
        fitScale: 0.8633
      },
      {
        source: "head-team-0.webp",
        sx: 291,
        sy: 323,
        sw: 313,
        sh: 319,
        anchorX: 0.647,
        anchorY: 0.9781,
        fitScale: 0.9884
      },
      {
        source: "head-angle-samples.webp",
        sx: 37,
        sy: 18,
        sw: 683,
        sh: 679,
        anchorX: 0.6098,
        anchorY: 0.9897,
        fitScale: 1
      },
      {
        source: "head-angle-samples.webp",
        sx: 1449,
        sy: 21,
        sw: 705,
        sh: 683,
        anchorX: 0.5809,
        anchorY: 0.9898,
        fitScale: 1
      },
      {
        source: "head-team-0.webp",
        sx: 31,
        sy: 645,
        sw: 245,
        sh: 304,
        anchorX: 0.6429,
        anchorY: 0.977,
        fitScale: 0.821
      },
      {
        source: "head-team-0.webp",
        sx: 276,
        sy: 642,
        sw: 318,
        sh: 309,
        anchorX: 0.6557,
        anchorY: 0.9773,
        fitScale: 1
      },
      {
        source: "head-team-0.webp",
        sx: 594,
        sy: 647,
        sw: 312,
        sh: 304,
        anchorX: 0.6186,
        anchorY: 0.977,
        fitScale: 1
      },
      {
        source: "head-team-0.webp",
        sx: 906,
        sy: 653,
        sw: 320,
        sh: 299,
        anchorX: 0.6141,
        anchorY: 0.9766,
        fitScale: 1
      },
      {
        source: "head-team-0.webp",
        sx: 31,
        sy: 949,
        sw: 244,
        sh: 298,
        anchorX: 0.6455,
        anchorY: 0.9765,
        fitScale: 0.8332
      },
      {
        source: "head-team-0.webp",
        sx: 275,
        sy: 951,
        sw: 331,
        sh: 300,
        anchorX: 0.648,
        anchorY: 0.9767,
        fitScale: 1
      },
      {
        source: "head-team-0.webp",
        sx: 606,
        sy: 951,
        sw: 283,
        sh: 297,
        anchorX: 0.6943,
        anchorY: 0.9764,
        fitScale: 0.9823
      },
      {
        source: "head-team-0.webp",
        sx: 941,
        sy: 952,
        sw: 285,
        sh: 299,
        anchorX: 0.6035,
        anchorY: 0.9766,
        fitScale: 0.9467
      }
    ],
    [
      {
        source: "head-team-1.webp",
        sx: 0,
        sy: 14,
        sw: 312,
        sh: 301,
        anchorX: 0.6699,
        anchorY: 0.9767,
        fitScale: 1
      },
      {
        source: "head-team-1.webp",
        sx: 312,
        sy: 18,
        sw: 328,
        sh: 297,
        anchorX: 0.5274,
        anchorY: 0.9764,
        fitScale: 1
      },
      {
        source: "head-team-1.webp",
        sx: 640,
        sy: 23,
        sw: 287,
        sh: 293,
        anchorX: 0.6551,
        anchorY: 0.9761,
        fitScale: 0.996
      },
      {
        source: "head-team-1.webp",
        sx: 933,
        sy: 8,
        sw: 347,
        sh: 305,
        anchorX: 0.5548,
        anchorY: 0.977,
        fitScale: 1
      },
      {
        source: "head-team-1.webp",
        sx: 32,
        sy: 315,
        sw: 288,
        sh: 298,
        anchorX: 0.6597,
        anchorY: 0.9765,
        fitScale: 0.9548
      },
      {
        source: "head-team-1.webp",
        sx: 320,
        sy: 315,
        sw: 301,
        sh: 291,
        anchorX: 0.6578,
        anchorY: 0.9759,
        fitScale: 1
      },
      {
        source: "head-team-1.webp",
        sx: 621,
        sy: 316,
        sw: 336,
        sh: 293,
        anchorX: 0.5446,
        anchorY: 0.9761,
        fitScale: 1
      },
      {
        source: "head-team-1.webp",
        sx: 957,
        sy: 313,
        sw: 329,
        sh: 300,
        anchorX: 0.6109,
        anchorY: 0.9767,
        fitScale: 1
      },
      {
        source: "head-team-1.webp",
        sx: 49,
        sy: 613,
        sw: 244,
        sh: 289,
        anchorX: 0.7029,
        anchorY: 0.9758,
        fitScale: 0.8516
      },
      {
        source: "head-team-1.webp",
        sx: 293,
        sy: 606,
        sw: 318,
        sh: 298,
        anchorX: 0.7107,
        anchorY: 0.9765,
        fitScale: 1
      },
      {
        source: "head-team-1.webp",
        sx: 611,
        sy: 609,
        sw: 337,
        sh: 298,
        anchorX: 0.6276,
        anchorY: 0.9765,
        fitScale: 1
      },
      {
        source: "head-team-1.webp",
        sx: 948,
        sy: 613,
        sw: 336,
        sh: 295,
        anchorX: 0.6429,
        anchorY: 0.9763,
        fitScale: 1
      },
      {
        source: "head-team-1.webp",
        sx: 0,
        sy: 902,
        sw: 333,
        sh: 311,
        anchorX: 0.5,
        anchorY: 0.9775,
        fitScale: 1
      },
      {
        source: "head-team-1.webp",
        sx: 333,
        sy: 904,
        sw: 306,
        sh: 295,
        anchorX: 0.6324,
        anchorY: 0.9763,
        fitScale: 1
      },
      {
        source: "head-team-1.webp",
        sx: 639,
        sy: 907,
        sw: 319,
        sh: 294,
        anchorX: 0.674,
        anchorY: 0.9762,
        fitScale: 0.9853
      },
      {
        source: "head-team-1.webp",
        sx: 958,
        sy: 908,
        sw: 324,
        sh: 296,
        anchorX: 0.588,
        anchorY: 0.9764,
        fitScale: 1
      }
    ]
  ]
};

// src/game/presentation/portrait-catalog.js
var sources = ["head-angle-samples.webp", "head-team-0.webp", "head-team-1.webp"], GAME_PORTRAIT_FIT = Object.freeze({ seatR: 0.5, sideR: 0.25 }), images = null, ready2 = !1;
async function loadGamePortraits(loadImage) {
  if (!loadImage && typeof Image > "u") return !1;
  if (loadImage)
    try {
      return images = Object.fromEntries(await Promise.all(sources.map(async (name) => [name, await loadImage(name)]))), ready2 = !0, !0;
    } catch {
      return ready2 = !1, !1;
    }
  images || (images = Object.fromEntries(sources.map((name) => {
    let image = new Image();
    return image.src = new URL(`./assets/${name}`, document.baseURI).href, [name, image];
  })));
  try {
    return await Promise.all(Object.values(images).map((image) => image.decode())), ready2 = !0, !0;
  } catch (error) {
    return console.warn("New player portraits could not load; using the previous atlas.", error), !1;
  }
}
function getGamePortrait(side, num) {
  let sample = portrait_samples_default.teams[side]?.[num - 1];
  return !ready2 || !sample ? null : { ...sample, image: images[sample.source], normalized: !0 };
}

// src/game/competition/studio.js
var showBond2 = (x) => Math.max(-2, Math.min(2, Math.round((Number(x) - 50) / 20))) || 0, images2;
async function paintHeads() {
  let heads = [...document.querySelectorAll("canvas[data-head]")];
  if (heads.length && (images2 ??= loadGamePortraits(async (name) => {
    let im = new Image();
    return im.src = globalThis.offlineImages?.[name] || "./assets/" + name, await im.decode(), im;
  }), !!await images2))
    for (let el of heads) {
      let img = getGamePortrait(...el.dataset.head.split(",").map(Number));
      if (!img || !el.isConnected) continue;
      let size = 104 / Math.max(img.sw, img.sh);
      el.getContext("2d").drawImage(img.image, img.sx, img.sy, img.sw, img.sh, (112 - img.sw * size) / 2, 108 - img.sh * size, img.sw * size, img.sh * size);
    }
}
var head = (p) => '<canvas class="avatar" width="112" height="112" data-head="' + esc(p.portrait) + '" aria-hidden="true"></canvas>', peopleName = (s2, k) => esc(s2.world.people[k]?.name || s2.world.alumni[k]?.name || "\u5DF2\u79BB\u961F"), who = (s2, p) => '<div class="person">' + head(p) + "<div><h3>" + esc(p.name) + " <strong>" + rating(p) + "</strong></h3><small>" + esc(p.primaryPos) + " \xB7 " + years(s2, p) + " \u5C81 \xB7 " + ambition(p) + "</small></div></div>", reportLink = (s2, id2) => btn("scout/" + id2, peopleName(s2, id2), "link"), signed = (p) => p.special != null ? '<p class="gold">\u25C6 ' + talentNames[p.special] + " \xB7 \u6BD4\u8D5B\u4E2D" + skills[p.special] + " +1\uFF0C\u6700\u9AD8 10</p>" : "", attributes = (p) => '<div class="attrs">' + p.attributes.map((a, i) => "<div>" + skills[i] + " <b>" + a + "</b></div>").join("") + "</div>";
function trace(s2, id2) {
  let rows3 = ((s2.world.people[id2] || s2.world.alumni[id2])?.life || []).slice().reverse();
  return rows3.length ? '<div class="trace">' + rows3.map(([year, day, line, other]) => "<article><small>\u7B2C " + year + " \u5B63 \xB7 " + dateLabel({ season: year }, day).slice(5, 10) + "</small>" + esc(String(line).replace(/的关系 (\d+) → (\d+)$/, (_, a, b) => "\u7684\u5173\u7CFB " + showBond2(a) + " \u2192 " + showBond2(b))) + (other && s2.world.people[other]?.job === "player" ? reportLink(s2, other) : "") + "</article>").join("") + "</div>" : "<p>\u8FD8\u6CA1\u6709\u7559\u4E0B\u91CD\u8981\u7ECF\u5386\u3002</p>";
}
function scene2(s2, m) {
  let arc = s2.arcs.find((q) => q.k === m.arc);
  return arc ? '<div class="duo">' + arc.ids.map((id2) => s2.world.people[id2]).map((p) => '<button data-do="scout/' + p.id + '">' + head(p) + "<span>" + esc(p.name) + "<small>" + esc(p.primaryPos) + " \xB7 " + years(s2, p) + " \u5C81</small></span></button>").join("") + "</div>" + (m.back ? "<small>\u4F60\u4E0A\u6B21\u9009\u62E9\u4E86\u300C" + esc(s2.inbox.find((a) => a.arc === arc.k && !a.back)?.answer) + "\u300D</small>" : "") + (arc.other && s2.world.free.includes(arc.other) && !m.back ? btn("compare/" + arc.other, "\u5173\u6CE8 " + peopleName(s2, arc.other), "link") : "") : "";
}
function relationships(s2, p) {
  let t = club(s2), a = s2.world.contracts[p.id], coach = t.boss, known = t.shirts.filter((uid) => p.id !== uid && showBond2(bond(s2, p.id, uid)) !== 0).sort((a2, b) => bond(s2, p.id, b) - bond(s2, p.id, a2));
  return '<div class="connections"><span>\u4E0E\u4F60\uFF08\u22122 \uFF5E +2\uFF09 <b>' + showBond2(bond(s2, p.id, coach)) + "</b></span>" + known.map((uid) => "<span>" + reportLink(s2, uid) + " " + showBond2(bond(s2, p.id, uid)) + "</span>").join("") + "</div>" + (a?.club === s2.club ? "<small>\u6548\u529B " + (s2.season - a.since + 1) + " \u5B63 \xB7 \u961F\u5185\u597D\u53CB " + friends(s2, p.id).length + " \u4EBA \xB7 " + (retiring(s2, p) ? "\u672C\u5B63\u9000\u5F79" : "\u5408\u540C\u81F3\u7B2C " + a.until + " \u5B63") + "</small>" : "");
}
function inspectPlayer(s2, id2) {
  let p = s2.world.people[id2], v = s2.stats[id2];
  return '<div class="line"><small>\u7403\u5458\u6863\u6848</small>' + btn("close", "\u5173\u95ED \xD7") + "</div>" + (p?.attributes ? who(s2, p) + signed(p) + relationships(s2, p) + attributes(p) : "<h3>" + peopleName(s2, id2) + "</h3>") + (v ? "<p>\u672C\u5B63 " + v.games + " \u573A \xB7 " + v.goals + " \u7403 \xB7 " + v.assists + " \u52A9\u653B</p>" : "") + trace(s2, id2);
}
function playerCard(s2, p) {
  return who(s2, p) + signed(p) + relationships(s2, p) + '<div class="actions">' + btn("intent/keep/" + p.id, "\u5E0C\u671B\u7559\u961F") + btn("intent/sell/" + p.id, "\u5E0C\u671B\u79BB\u961F") + "</div><details open><summary>\u4ED6\u7684\u7ECF\u5386</summary>" + trace(s2, p.id) + "</details>";
}
function list(s2, ids, state, selectId, draft) {
  return '<div class="pick-list">' + ids.map((id2) => {
    let p = s2.world.people[id2], c = s2.world.contracts[id2].club;
    return '<button class="pick-row ' + (id2 === selectId ? "chosen" : "") + '" data-do="target/' + id2 + '">' + head(p) + "<span><b>" + esc(p.name) + "</b><small>" + esc(p.primaryPos) + " \xB7 " + years(s2, p) + " \u5C81</small></span><span>" + esc(draft ? ambition(p) : CLUBS[c] || "\u81EA\u7531\u7403\u5458") + "</span><strong>" + rating(p) + "</strong></button>";
  }).join("") + "</div>";
}
var filters = (state, goalie, draft = !1) => goalie ? "" : select("marketPos", { "-1": "\u5168\u90E8\u4F4D\u7F6E", 1: "\u540E\u536B", 2: "\u4E2D\u573A", 3: "\u524D\u950B", ...draft ? {} : { 0: "\u95E8\u5C06" } }, state.pos);
function draftView(s2, state) {
  let d = s2.draft, k = d.queue[0], m = waiting(s2), picks = d.picks.map((a) => row([a.round, CLUBS[a.c], reportLink(s2, a.id), a.n, peopleName(s2, a.out)])).reverse(), record = card2("\u9009\u79C0\u8BB0\u5F55", grid(["\u8F6E", "\u7403\u961F", "\u65B0\u63F4", "\u53F7", "\u79BB\u961F"], picks));
  if (!k) return card2("\u672C\u5C4A\u9009\u79C0\u7ED3\u675F", "<p>50 \u540D\u65B0\u4EBA\u4E2D\u6709 " + d.picks.filter((x) => !x.extra).length + " \u4EBA\u88AB\u9009\u4E2D\u3002\u5176\u4F59\u8FDB\u5165\u81EA\u7531\u5E02\u573A\u3002</p>" + btn("go/market", "\u67E5\u770B\u8F6C\u4F1A\u5E02\u573A")) + record;
  let all = targets(s2), filtered = all.filter((id3) => state.pos === -1 || group(s2.world.people[id3]) === state.pos), ids = filtered.length ? filtered : all, id2 = ids.includes(state.uid) ? state.uid : ids[0], p = s2.world.people[id2];
  return filtered.length || (state.pos = -1), '<section class="draft-title"><small>\u65B0\u79C0\u5927\u4F1A\u3000 /\u3000' + (s2.season === 1 ? "\u9996\u5B63\u6309\u5B9E\u529B\u4ECE\u5F31\u5230\u5F3A" : "\u6309\u4E0A\u5B63\u6392\u540D\u5012\u5E8F") + "\u3000 /\u3000 \u6BCF\u961F\u6BCF\u8F6E\u4E00\u4EBA</small><h2>\u7B2C " + k.round + " \u8F6E\uFF0C\u7B2C " + (d.picks.length + 1) + " \u987A\u4F4D</h2><p>\u672C\u5C4A\u5171 50 \u4EBA\u3002\u4F60\u8FD8\u6709 " + d.queue.filter((v) => v.c === s2.club).length + " \u4E2A\u7A7A\u7F3A\uFF0C\u8FD9\u6B21\u8865\u5165 " + k.n + " \u53F7" + (k.n === 1 || k.n === 16 ? "\u95E8\u5C06" : "\u5916\u573A\u7403\u5458") + "\uFF0C\u63A5\u66FF " + peopleName(s2, club(s2).shirts[k.n - 1]) + '\u3002\u9009\u79C0\u6743\u4E0D\u80FD\u4EA4\u6613\u3002</p><div class="order">' + d.order.map((c) => '<span class="' + (c === s2.club ? "now" : "") + '">' + CLUBS[c] + "</span>").join("") + '</div></section><div class="cols"><div>' + card2("\u53EF\u9009\u7403\u5458 \xB7 " + ids.length, list(s2, ids, state, id2, !0), filters(state, !group(p), !0)) + "</div><div>" + card2("\u8003\u5BDF\u62A5\u544A", who(s2, p) + signed(p) + attributes(p) + "<p>\u5165\u9009\u540E\u81EA\u52A8\u7B7E\u7EA6\u4E09\u5B63\u300217\u300118 \u53F7\u662F\u50A8\u5907\u4F4D\uFF0C\u53EF\u5728\u7403\u961F\u9875\u8C03\u5165\u6BD4\u8D5B\u540D\u5355\u3002</p>" + btn("answer/" + m.id + "/" + id2, "\u9009\u4E2D " + esc(p.name), "primary")) + record + "</div></div>";
}
function marketView(s2, state) {
  let t = club(s2), size = 3 + t.staff[1].level, free2 = s2.world.free, pool2 = [...free2, ...s2.world.clubs.flatMap((x) => x === t ? [] : x.shirts)].filter((id3) => !retiring(s2, s2.world.people[id3])), byFit = (id3) => {
    let p2 = s2.world.people[id3], weak = Math.min(...roster(s2).filter((o) => group(o) === group(p2)).map(rating), 85);
    return rating(p2) - weak + (free2.includes(id3) ? 6 : 0);
  }, picks = pool2.slice().sort((a, b) => byFit(b) - byFit(a)).slice(0, size), ids = (state.filter === 0 ? picks : pool2.filter((id3) => state.filter === 1 ? free2.includes(id3) : state.filter === 2 ? !free2.includes(id3) : !0)).filter((id3) => state.pos < 0 || group(s2.world.people[id3]) === state.pos);
  state.uid && pool2.includes(state.uid) && !ids.includes(state.uid) && ids.unshift(state.uid);
  let id2 = ids.includes(state.uid) ? state.uid : ids[0], p = s2.world.people[id2], options = p ? roster(s2).filter((x) => group(x) === 0 == (group(p) === 0)).sort((a, b) => rating(a) - rating(b)) : [], out = options.find((x) => x.id === state.out) || options[0];
  return '<div class="cols"><div>' + card2("\u7403\u63A2\u540D\u5355", '<div class="actions">' + select("marketFilter", ["\u7403\u63A2\u63A8\u8350 \xB7 " + size + " \u4EBA", "\u81EA\u7531\u5E02\u573A", "\u5176\u4ED6\u4FF1\u4E50\u90E8", "\u6240\u6709\u4EBA\u9009"], state.filter) + filters(state, !1) + "</div>" + list(s2, ids, state, id2, !1), marketOpen(s2) ? "\u7A97\u53E3\u5DF2\u5F00" : "\u6682\u65F6\u5173\u7A97") + "</div><div>" + card2("\u5F15\u63F4\u610F\u5411", p ? who(s2, p) + signed(p) + attributes(p) + relationships(s2, p) + "<p>\u82E5\u7B7E\u4E0B\u4ED6\uFF0C\u8BA9\u8C01\u79BB\u5F00 18 \u4EBA\u540D\u5355\uFF1F</p>" + select("out", Object.fromEntries(options.map((x) => [x.id, x.name + " \xB7 " + x.primaryPos + " \xB7 " + rating(x)])), out.id) + "<p>" + reportLink(s2, out.id) + " \u7684\u6863\u6848\u53EF\u4F9B\u6BD4\u8F83\u3002\u8D39\u7528\u548C\u85AA\u6C34\u7531\u8463\u4E8B\u4F1A\u51B3\u5B9A\u3002</p>" + btn("intent/buy/" + id2 + "/" + out.id, "\u5411\u8463\u4E8B\u4F1A\u63A8\u8350", "primary", marketOpen(s2) ? "" : "disabled") : "<p>\u6B64\u4F4D\u7F6E\u6682\u65E0\u4EBA\u9009\u3002</p>") + card2("\u672C\u5E74\u5269\u4F59\u9884\u7B97 \xB7 " + money(budget(s2)), "<p>\u5B63\u524D\u548C\u7B2C\u4E5D\u8F6E\u7ED3\u675F\u540E\u53EF\u529E\u7406\u8F6C\u4F1A\u3002\u5A01\u671B\u70B9\u80FD\u63D0\u9AD8\u8463\u4E8B\u4F1A\u7684\u652F\u6301\u529B\u5EA6\uFF0C\u7403\u5458\u548C\u539F\u4FF1\u4E50\u90E8\u4ECD\u7136\u53EF\u4EE5\u62D2\u7EDD\u3002</p>") + "</div></div>";
}
var actions = { keep: "\u7559\u4F4F", sell: "\u9001\u8D70", buy: "\u5F15\u8FDB", upgrade: "\u8058\u8BF7\u66F4\u5F3A\u7684\u4EBA\u63A5\u66FF", replace: "\u66F4\u6362", retain: "\u7559\u4EFB" };
function petition(s2, action, id2, out, points = 0) {
  let q = preview(s2, action, id2, points, out), p = s2.world.people[id2];
  return '<div class="line"><small>\u63D0\u4EA4\u8463\u4E8B\u4F1A</small>' + btn("close", "\u53D6\u6D88 \xD7") + "</div><h2>" + actions[action] + " " + esc(p.name) + "</h2>" + (out ? "<p>\u6210\u529F\u540E\uFF0C" + peopleName(s2, out) + " \u5C06\u79BB\u961F\u3002</p>" : "") + (q.reason ? "<p>" + esc(q.reason) + "</p>" : '<p>\u6295\u5165\u672C\u5B63\u5A01\u671B\u70B9\u3000<b id="points-label">' + fmt(points) + "</b> / " + fmt(s2.points) + '</p><input id="points" aria-label="\u6295\u5165\u5A01\u671B\u70B9" type="range" min="0" max="' + s2.points + '" value="' + points + '" ' + (s2.points ? "" : "disabled") + '><div class="line"><span>\u4E0D\u4F7F\u7528</span><span id="support">\u8463\u4E8B\u4F1A\u652F\u6301 ' + Math.round(q.priority * 100) + "%</span></div><p>\u63D0\u4EA4\u5373\u6D88\u8017\uFF0C\u5931\u8D25\u4E5F\u4E0D\u9000\u3002\u957F\u671F\u5A01\u671B\u4E0D\u53D8\u3002\u9884\u7B97\u5269\u4F59 " + money(budget(s2)) + "\u3002</p>" + btn("send/" + action + "/" + id2 + "/" + out, "\u786E\u8BA4\u63D0\u4EA4", "primary"));
}
function board(s2) {
  let t = club(s2);
  return '<div class="metrics">' + [["\u8D5B\u5B63\u76EE\u6807", "\u524D " + t.target + " \u540D"], ["\u957F\u671F\u5A01\u671B", fmt(s2.manager.prestige)], ["\u672C\u5B63\u5A01\u671B\u70B9", fmt(s2.points) + " / " + fmt(s2.allowance)], ["\u53EF\u7528\u9884\u7B97", money(budget(s2))]].map(([a, b]) => "<div><small>" + a + "</small><b>" + b + "</b></div>").join("") + '</div><div class="cols"><div>' + card2("\u4FF1\u4E50\u90E8\u804C\u5458", t.staff.map((m, i) => "<article><small>" + staffRoles[i][0] + "\u3000 /\u3000\u6C34\u5E73 " + m.level + "</small><h3>" + esc(m.name) + "</h3><p>" + staffRoles[i][1] + '</p><div class="actions">' + btn("intent/upgrade/" + m.id, "\u8981\u6C42\u5347\u7EA7") + btn("intent/replace/" + m.id, "\u4E0D\u60F3\u5408\u4F5C") + btn("intent/retain/" + m.id, "\u5E0C\u671B\u7559\u4EFB") + "</div></article>").join("")) + "</div><div>" + card2("\u4F60\u7684\u51B3\u5B9A\u6743", '<p>\u5728\u7403\u961F\u9875\u70B9\u540D\u7559\u4EBA\u6216\u9001\u8D70\u7403\u5458\uFF0C\u5728\u5F15\u63F4\u9875\u63A8\u8350\u4EBA\u9009\u3002\u6BCF\u4E2A\u8BF7\u6C42\u90FD\u53EF\u4EE5\u6295\u5165 0 \u5230\u5168\u90E8\u5269\u4F59\u5A01\u671B\u70B9\u3002\u957F\u671F\u5A01\u671B\u9760\u91CD\u8981\u6210\u5C31\u63D0\u9AD8\uFF0C\u5728\u65B0\u8D5B\u5B63\u6362\u6210\u7B49\u989D\u70B9\u6570\uFF0C\u4E0D\u7ED3\u8F6C\u3002</p><p>\u8463\u4E8B\u4F1A\u540C\u610F\u5347\u7EA7\u540E\uFF0C\u4E00\u5B9A\u4F1A\u627E\u6765\u6C34\u5E73\u66F4\u9AD8\u7684\u804C\u5458\u3002\u5355\u7EAF\u6362\u4EBA\u5219\u4E0D\u4FDD\u8BC1\u6C34\u5E73\u3002</p><div class="actions">' + btn("go/team", "\u7403\u961F") + btn("go/market", "\u5F15\u63F4") + "</div>") + card2("\u8463\u4E8B\u4F1A\u7B54\u590D", s2.requests.slice().reverse().map((q) => "<article><small>" + dateLabel(s2, q.day) + " \xB7 " + fmt(q.points) + " \u70B9</small><h4>" + esc(q.title) + "</h4><p>" + esc(q.detail) + "</p></article>").join("") || "<p>\u5C1A\u672A\u63D0\u4EA4\u7533\u8BF7</p>") + "</div></div>";
}
function honours(s2) {
  let c = s2.manager;
  return '<div class="cols"><div>' + card2("\u6267\u6559\u5C65\u5386 \xB7 \u5A01\u671B " + fmt(c.prestige), c.journal.slice().reverse().map((q) => "<article><small>\u7B2C " + q.season + " \u5B63</small><h4>" + esc(events[q.id]?.[0]) + "</h4><p>" + esc(q.detail) + "</p></article>").join("") || "<p>\u91CD\u8981\u65F6\u523B\u4F1A\u8BB0\u5728\u8FD9\u91CC\u3002</p>") + "</div><div>" + card2("\u9996\u6B21\u8FBE\u6210\u5956\u52B1", "<p>\u6BCF\u9879\u81EA\u52A8\u5956\u52B1\u4E00\u6B21\u3002\u957F\u671F\u5A01\u671B\u6700\u9AD8 10.0\u3002\u8D5B\u5B63\u4E2D\u83B7\u5F97\u7684\u5A01\u671B\u4F1A\u8BA1\u5165\u4E0B\u5B63\u989D\u5EA6\u3002</p>" + Object.entries(events).map(([id2, [title, n]]) => "<p>" + title + "\u3000" + (c.awards.some((a) => a.id === id2) ? "\u5DF2\u83B7\u5F97" : "+" + fmt(n)) + "</p>").join("")) + "</div></div>";
}
function logView(s2, state) {
  return card2("\u8DB3\u575B\u52A8\u6001", s2.news.filter((v) => state.newsClub < 0 || state.newsClub === v.c).map((v) => "<article><small>" + dateLabel(s2, v.day) + " \xB7 " + CLUBS[v.c] + " \xB7 " + esc(v.what) + "</small><h4>" + (v.uid && s2.world.people[v.uid]?.attributes ? reportLink(s2, v.uid) : esc(v.name)) + "</h4>" + esc(v.detail) + "</article>").join("") || "<p>\u6682\u65E0\u6D88\u606F</p>", select("newsClub", { "-1": "\u5168\u90E8\u7403\u961F", ...CLUBS }, state.newsClub));
}
function desk(s2) {
  let t = club(s2), q = s2.arcs.find((q2) => !q2.done);
  if (!q) return marketOpen(s2) ? card2("\u8F6C\u4F1A\u7A97\u53E3\u5DF2\u5F00", "<p>\u53EF\u7528\u9884\u7B97 " + money(budget(s2)) + "\uFF0C\u672C\u5B63\u8FD8\u53EF\u4F7F\u7528 " + fmt(s2.points) + " \u70B9\u5A01\u671B\u3002</p>", btn("go/market", "\u67E5\u770B\u4EBA\u9009", "link")) : "";
  let [a, b] = q.ids.map((id2) => s2.world.people[id2]);
  return card2("\u66F4\u8863\u5BA4 \xB7 \u7B2C " + q.due + " \u8F6E\u518D\u8C08", '<div class="connections">' + reportLink(s2, a.id) + reportLink(s2, b.id) + "</div><p>" + esc(q.context) + "</p>" + (q.first ? "<p>\u4F60\u9009\u62E9\u4E86 " + esc(s2.inbox.find((x) => x.arc === q.k && !x.back)?.answer) + "</p>" : "") + (q.other && s2.world.free.includes(q.other) ? btn("compare/" + q.other, "\u67E5\u770B " + peopleName(s2, q.other)) : ""));
}
function gameNotes(s2, f) {
  if (!f.lineups) return "";
  let report = f.report, plays = report ? '<div class="plays">' + ["\u5C04\u95E8", "\u5E26\u7403", "\u4F20\u7403"].map((name, i) => {
    let a = report.counts[0][i], b = report.counts[1][i];
    return "<div><span>" + a + "</span><small>" + name + "\u52A8\u4F5C</small><span>" + b + "</span></div>";
  }).join("") + "</div>" + report.goals.map(([r, c, id2, a, b, kind]) => '<div class="goal-line"><small>\u7B2C ' + r + " \u56DE\u5408</small><b>" + a + " \u2013 " + b + "</b><span>" + CLUBS[c] + "\u3000" + (id2 ? reportLink(s2, id2) + (kind === "own" ? " \u4E4C\u9F99" : "") : "\u672A\u8BB0\u5F55\u5F97\u5206\u8005") + "</span></div>").join("") : "", legacy = report ? "" : [f.home, f.away].map((c) => {
    let missing = (f.home === c ? f.result.home : f.result.away) - (f.lineups[c] || []).reduce((a, l) => a + l[1], 0);
    return missing > 0 ? "<small>" + CLUBS[c] + " \xB7 \u65E7\u8BB0\u5F55\u6709 " + missing + " \u7403\u672A\u5F52\u5165\u4E2A\u4EBA\u7EDF\u8BA1</small>" : "";
  }).join("");
  return plays + legacy + [f.home, f.away].map((c) => {
    let players = f.lineups[c] || [];
    if (!players.length) return "";
    let lines = players.filter(([, g, a]) => g || a).map(([id2, g, a]) => peopleName(s2, id2) + (g ? " " + g + "\u7403" : "") + (a ? " " + a + "\u52A9" : ""));
    return '<div class="squad"><b>' + CLUBS[c] + "</b>\u3000" + lines.join("\u3000") + "<small>" + players.map(([id2]) => reportLink(s2, id2)).join(" \xB7 ") + "</small></div>";
  }).join("");
}

// src/game/competition/fast.js
function solve(worker, season, week, fixture) {
  return new Promise((resolve2, reject) => {
    let finish = (fn, msg) => {
      clearTimeout(timeout2), worker.onerror = worker.onmessage = null, fn(msg);
    }, timeout2 = setTimeout(() => finish(reject, Error("\u5355\u573A\u8BA1\u7B97\u8D85\u65F6\uFF0C\u5DF2\u5B8C\u6210\u7684\u573A\u6B21\u4F1A\u4FDD\u7559\u3002")), 18e4);
    worker.onerror = (e) => finish(reject, Error(e.message || "\u5355\u573A\u8BA1\u7B97\u4E2D\u65AD")), worker.onmessage = (e) => e.data.error ? finish(reject, Error(e.data.error)) : finish(resolve2, e.data.result);
    try {
      worker.postMessage({ season, week, fixture });
    } catch (e) {
      finish(reject, e);
    }
  });
}
var storageKey = "football-v63-warm", eligible = (s2, f) => !f.result && f.away !== null && f.home !== s2.club && f.away !== s2.club;
function stamp(s2, w, f) {
  return JSON.stringify([s2.session, s2.season, f.id, ...[f.home, f.away].map((c) => {
    let t = s2.world.clubs[c];
    return [
      c,
      s2.world.people[t.boss].profile,
      s2.weeks.some((k) => matchDay(k) > matchDay(w) && matchDay(k) - matchDay(w) <= 4 && k.games.some((g) => g.away !== null && [g.home, g.away].includes(c))),
      t.shirts.slice(0, 16).map((id2, i) => {
        let p = s2.world.people[id2];
        return [id2, p.special, p.attributes, p.preferences, p.tendency, ban(s2, w.kind, c, i + 1), availableEnergy(s2, w, c, i + 1)];
      })
    ];
  })]);
}
function readCache() {
  try {
    return JSON.parse(sessionStorage.getItem(storageKey));
  } catch {
    return null;
  }
}
function cached(s2, f, w) {
  if (!s2.world.parallel || !eligible(s2, f)) return;
  let c = readCache(), entry = c?.entries?.[f.id];
  if (!(!entry || c.token && c.token !== s2.warmToken || entry.key !== stamp(s2, w, f)))
    return entry.result;
}
var work;
function cancelWarm() {
  if (work) {
    work.stopped = !0;
    for (let worker of work.workers)
      worker.onmessage?.({ data: { error: "\u53D6\u6D88\u9884\u6F14" } }), worker.terminate();
    work = null;
  }
}
function warm2(s2, w, token = null) {
  if (!s2?.world.parallel || !w || s2.prepared !== w.kind + "-" + w.round || !s2.session) {
    cancelWarm();
    return;
  }
  let jobs2 = w.games.filter((f) => eligible(s2, f)), keys2 = jobs2.map((f) => stamp(s2, w, f)), version = JSON.stringify([token, keys2]);
  if (work?.version === version) {
    let el = document.querySelector("[data-warm]");
    el && work.message && (el.textContent = work.message);
    return;
  }
  if (cancelWarm(), !jobs2.length) return;
  let old = readCache(), cache = { token, season: s2.season, session: s2.session, entries: {} }, save = () => {
    try {
      sessionStorage.setItem(storageKey, JSON.stringify(cache));
    } catch {
    }
  }, state = work = { version, pending: /* @__PURE__ */ new Map(), workers: [], stopped: !1 }, update = () => {
    let el = document.querySelector("[data-warm]");
    state.message = "\u5176\u4ED6\u573A\u6B21\u5DF2\u6F14\u7B97 " + Object.keys(cache.entries).length + " / " + jobs2.length + " \xB7 \u786E\u8BA4\u540E\u624D\u4FDD\u5B58", el && (el.textContent = state.message);
  }, open = [];
  jobs2.forEach((f, i) => {
    let entry = old?.entries?.[f.id];
    entry?.key === keys2[i] && (!old.token || old.token === token || old.token === s2.warmToken) ? cache.entries[f.id] = entry : open.push(i);
  }), save(), update();
  let thin = { ...s2, life: void 0, history: [], inbox: [], stats: {}, news: [] };
  async function lane() {
    let worker;
    try {
      for (; !state.stopped && open.length; ) {
        let i = open.shift(), f = jobs2[i];
        worker ??= new Worker(globalThis.careerEngineURL || "./career-worker.js"), state.workers.includes(worker) || state.workers.push(worker);
        let pending = solve(worker, thin, w, f).catch(() => null);
        state.pending.set(f.id, pending);
        let result = await pending;
        if (state.pending.delete(f.id), state.stopped || !result) return;
        cache.entries[f.id] = { home: f.home, away: f.away, key: keys2[i], result }, save(), update();
      }
    } finally {
      worker?.terminate();
    }
  }
  state.open = open;
  let lanes2 = token ? 1 : (navigator.hardwareConcurrency || 2) >= 6 ? 2 : 1;
  for (let i = 0; i < lanes2; i++) lane().catch(() => {
  });
}
function takeWarm(s2, w, games3) {
  return work && (work.open.length = 0), games3.map((f) => cached(s2, f, w) || eligible(s2, f) && work?.pending.get(f.id) || null);
}
typeof window < "u" && window.addEventListener("pagehide", cancelWarm);

// src/game/competition/validate.js
var assert = (ok, name) => {
  if (!ok) throw Error("\u5B58\u6863\u4E2D\u7684" + name + "\u4E0D\u5B8C\u6574\uFF0C\u8BF7\u6362\u7528\u5907\u4EFD");
}, list2 = (a) => Array.isArray(a), int = (x, l, h) => Number.isSafeInteger(x) && x >= l && x <= h, validID = (s2) => typeof s2 == "string" && /^[A-Za-z0-9_-]{1,64}$/.test(s2);
function validateSeason(s2) {
  let order = [], pairs = /* @__PURE__ */ new Set();
  for (let i = 1; i <= 18; i++) {
    order.push(["league", i, 5]);
    let cupIndex = [2, 6, 12, 18].indexOf(i);
    cupIndex >= 0 && order.push(["cup", cupIndex, 8 >> cupIndex]);
  }
  let open = !1, prior;
  for (let [i, w] of s2.weeks.entries()) {
    let [kind, n, count] = order[i], cup = kind === "cup", expected = cup && n > 0 && (!prior.length || !prior.every((f) => f.away === null || f.result)) ? 0 : count;
    assert(w.kind === kind && w.round === n && w.games.length === expected, "\u8D5B\u7A0B\u6B21\u5E8F"), cup && n === 0 && assert(w.games.filter((g) => g.away === null).length === 6, "\u8F6E\u7A7A\u5B89\u6392");
    for (let [j, g] of w.games.entries()) {
      if (assert(int(g.home, 0, 9) && (int(g.away, 0, 9) || cup && n === 0 && g.away === null && !g.result), "\u5BF9\u9635"), assert(g.id === kind + "-" + n + "-" + j, "\u6BD4\u8D5B\u7F16\u53F7"), open && assert(!g.result, "\u65E5\u671F\u8FDB\u5EA6"), cup || pairs.add(g.home + "-" + g.away), cup && n > 0) {
        let win = (f) => f.away === null ? f.home : f.result.home === f.result.away ? f.result.penaltyWinner : f.result.home > f.result.away ? f.home : f.away;
        assert(g.home === win(prior[2 * j]) && g.away === win(prior[2 * j + 1]), "\u676F\u8D5B\u664B\u7EA7");
      }
      if (g.report && (assert(g.report.counts?.length === 2 && g.report.counts.every((a) => a.length === 3 && a.every((v) => int(v, 0, 5e3))), "\u6BD4\u8D5B\u52A8\u4F5C"), assert(list2(g.report.goals) && g.report.goals.every(([r, c, id2, a, b]) => int(r, 0, 300) && [g.home, g.away].includes(c) && (!id2 || validID(id2)) && int(a, 0, 500) && int(b, 0, 500)), "\u8FDB\u7403\u65F6\u95F4\u7EBF")), g.lineups) for (let c of [g.home, g.away]) assert(list2(g.lineups[c]) && g.lineups[c].every((v) => list2(v) && validID(v[0]) && int(v[1], 0, 500) && int(v[2], 0, 500)), "\u51FA\u573A\u8BB0\u5F55");
    }
    open ||= w.games.some((g) => g.away !== null && !g.result), cup && (prior = w.games);
  }
  assert(pairs.size === 90, "\u53CC\u5FAA\u73AF");
}
function validateDirector(s2) {
  let w = s2.world, all = new Set(w.clubs.flatMap((t) => t.shirts)), d = s2.draft;
  assert(s2.career63 && w.alumni && w.bonds && list2(w.free) && list2(s2.requests) && list2(s2.arcs) && list2(s2.news) && list2(s2.inbox), "\u751F\u6DAF\u7248\u672C"), assert(s2.requests.every((r) => validID(r.id) && int(r.points, 0, 100) && int(r.amount, 0, 15e3)) && s2.requests.reduce((sum, r) => sum + r.amount, 0) === w.clubs[s2.club].spent, "\u5E74\u5EA6\u9884\u7B97"), assert(int(s2.points, 0, s2.allowance) && int(s2.allowance, 30, 100) && s2.requests.reduce((a, r) => a + r.points, 0) + s2.points === s2.allowance, "\u5A01\u671B\u70B9");
  for (let t of w.clubs) {
    assert(t.staff.every((m, i) => w.people[m.id]?.level === m.level && w.people[m.id].role === i) && int(t.budget, 0, 15e3), "\u804C\u5458\u6863\u6848"), assert(t.staff.length === 5 && t.staff.every((m) => validID(m.id) && int(m.level, 1, 10)) && int(t.spent, 0, t.budget), "\u8463\u4E8B\u4F1A");
    for (let [i, id2] of t.shirts.entries()) assert(validID(id2) && int(w.people[id2].aim, 0, 4) && list2(w.people[id2].life) && keep(i + 1) === (group(w.people[id2]) === 0), "\u6CE8\u518C\u7403\u5458 " + id2);
  }
  assert(d.entrants.length === 50 && new Set(d.entrants).size === 50 && list2(d.pool) && list2(d.queue) && d.active === !!d.queue.length, "\u9009\u79C0");
  let order = [...d.picks, ...d.queue];
  assert(d.order.length === 10 && new Set(d.order).size === 10 && d.order.every((k) => int(k, 0, 9)), "\u987A\u5E8F"), assert(order.every((x, i) => int(x.n, 1, 18) && int(x.c, 0, 9) && int(x.round, 1, 18) && (!i || order[i - 1].round < x.round || order[i - 1].round === x.round && d.order.indexOf(order[i - 1].c) < d.order.indexOf(x.c))), "\u9009\u79C0\u8F6E\u6B21"), assert(d.entrants.every((id2) => validID(id2) && w.people[id2]) && new Set(d.picks.map((x) => x.id)).size === d.picks.length, "\u9009\u79C0\u8BB0\u5F55"), d.active && assert(d.queue[0].c === s2.club && s2.inbox.some((m) => m.story === "draft" && !m.answer && m.choices?.length && m.choices.every(([id2]) => d.pool.includes(id2))), "\u9009\u79C0\u51B3\u5B9A");
  for (let id2 of [...w.free, ...d.pool])
    assert(validID(id2) && w.people[id2]?.job === "player" && !all.has(id2) && w.contracts[id2]?.club === null, "\u5019\u9009\u4EBA"), all.add(id2);
  for (let uid of all) {
    let p = w.people[uid];
    assert(p.attributes?.length === 12 && p.attributes.every((x) => int(x, 1, 10)) && p.preferences && p.tendency && list2(p.portrait) && int(p.aim, 0, 4) && list2(p.life) && typeof p.name == "string" && typeof p.born == "string", "\u7403\u5458\u8D44\u6599"), assert(p.special == null || [3, 4, 5, 6, 7, 8, 10, 11].includes(p.special), "\u6280\u80FD");
  }
  return assert(Object.values(w.bonds).every((x) => int(x, 0, 100)), "\u5173\u7CFB"), assert(s2.inbox.every((m) => validID(m.id) && (!m.choices || list2(m.choices) && m.choices.every((v) => validID(v[0])))), "\u4FE1\u7BB1"), assert(s2.arcs.every((q) => list2(q.ids) && q.ids.every(validID) && library[q.index]), "\u4E8B\u4EF6"), !0;
}

// src/game/competition/import-career.js
function copyFinished(s2) {
  if (!s2 || s2.career62 !== 1 || s2.career63 || s2.schema !== 6 || s2.world?.clubs?.length !== 10 || !Number.isInteger(s2.season) || s2.season < 1 || !Array.isArray(s2.weeks) || s2.weeks.length !== 22 || !Number.isInteger(s2.club) || !s2.world.clubs[s2.club] || !Number.isInteger(s2.world.sequence) || s2.world.sequence < 0)
    throw Error("\u8BF7\u9009\u62E9 V6.3 \u5B58\u6863\uFF0C\u6216 V6.2 \u5DF2\u5B8C\u8D5B\u5B58\u6863");
  if (validateSeason(s2), currentWeek(s2)) throw Error("V6.2 \u53EA\u652F\u6301\u5B8C\u8D5B\u540E\u5BFC\u5165\uFF0C\u8BF7\u5148\u5728\u65E7\u7248\u5B8C\u6210\u676F\u8D5B\u51B3\u8D5B\u3002");
  let source = s2.world, w = s2.world = {
    id: source.id,
    mode: source.mode,
    seed: source.seed,
    managerId: source.managerId,
    parallel: !!source.parallel,
    sequence: source.sequence,
    changes: source.changes || [],
    clubs: [],
    people: {},
    contracts: {},
    alumni: source.alumni || {},
    bonds: {},
    free: []
  };
  s2.career63 = !0, s2.requests = [];
  let registered = /* @__PURE__ */ new Set();
  for (let old of source.clubs) {
    if (old.shirts?.length !== 23) throw Error("\u65E7\u6CE8\u518C\u540D\u5355\u4E0D\u5B8C\u6574");
    for (let id3 of old.shirts) {
      if (registered.has(id3) || source.contracts[id3]?.club !== old.id) throw Error("\u65E7\u6CE8\u518C\u51B2\u7A81");
      registered.add(id3);
    }
    let { id: id2, name, boss, balance, target: target2, operations } = old;
    w.people[boss] = source.people[boss], w.clubs.push({ id: id2, name, boss, balance, target: target2, operations, staff: [], ledger: [], shirts: old.shirts.slice(0, 18) });
  }
  for (let [id2, p] of Object.entries(source.people)) {
    if (p.job === "coach" || p.job === "retired") {
      w.people[id2] = p, source.contracts[id2] && (w.contracts[id2] = source.contracts[id2]);
      continue;
    }
    if (p.job !== "player") continue;
    let old = source.contracts[id2], c2 = old.club, registered2 = c2 != null && w.clubs[c2].shirts.includes(id2);
    w.people[id2] = p, w.contracts[id2] = { job: "player", club: registered2 ? c2 : null, wageK: old.wageK, until: old.until ?? s2.season, since: s2.season }, registered2 || w.free.push(id2);
    let trust = p.trust;
    p.drive === "\u6C42\u80DC" ? p.aim = 4 : p.drive === "\u52A1\u5B9E" && (p.aim = 0);
    for (let field of ["contacts", "drive", "trust", "xp", "room", "academy", "loyalty", "work", "influence", "mentor", "academySeason"]) delete p[field];
    if (initPlayer(s2, p, c2, 0), registered2) {
      memory(s2, id2, "\u4ECE\u4E0A\u4E00\u4E2A\u7248\u672C\u7EE7\u7EED\u6548\u529B\u4E8E" + w.clubs[c2].name);
      for (let h of [...s2.history].reverse()) {
        if (!h.stats?.some(([uid, k]) => uid === id2 && k === c2)) break;
        w.contracts[id2].since = h.season;
      }
      Number.isFinite(trust) && trust !== 50 && link(s2, w.clubs[c2].boss, id2, clamp(Math.round(trust), 0, 100) - 50, "\u65E7\u6863\u5173\u7CFB\u63A5\u7EED");
    }
    s2.stats[id2]?.games && (p.debut = s2.season), s2.stats[id2]?.goals && (p.firstGoal = s2.season);
  }
  for (let t of w.clubs) {
    setup(s2, t);
    let crew = source.clubs[t.id].crew;
    for (let [i, m] of t.staff.entries()) crew?.[i] && (m.name = crew[i].name, m.level = clamp(crew[i].level * 2, 1, 10));
  }
  let c = s2.manager;
  s2.manager = { prestige: c.prestige, awards: c.awards, journal: c.journal };
  for (let a of s2.manager.awards) a.choice || (s2.manager.prestige = Math.min(100, s2.manager.prestige + a.amount), a.choice = "prestige");
  validateWorld(s2), s2.inbox = s2.inbox.filter((m) => m.answer);
  let next2 = createSeason(s2.club, seeded(w.seed + s2.season * 7381), s2);
  return note(next2, "migrated", "\u4ECE V6.2 \u63A5\u624B", "\u4FDD\u7559\u65E7\u8D5B\u5B63\u6210\u7EE9\u3001\u6559\u7EC3\u3001\u9635\u5BB9\u524D 18 \u4EBA\u548C\u6218\u672F\uFF0C\u518D\u7ED3\u7B97\u5408\u540C\u3001\u9000\u5F79\u4E0E\u9009\u79C0\u300219 \u81F3 23 \u53F7\u8F6C\u4E3A\u81EA\u7531\u7403\u5458\u3002\u65E7\u4FE1\u4EFB\u8F6C\u5165\u552F\u4E00\u7684\u5173\u7CFB\u503C\u3002"), next2;
}

// src/game/competition/save.js
var slots = [1, 2, 3], prefix = "football-v66-", key2 = (n) => {
  if (!slots.includes(n)) throw Error("\u5B58\u6863\u4F4D\u7F6E\u65E0\u6548");
  return prefix + n;
}, active = () => slots.includes(+localStorage.getItem(prefix + "active")) ? +localStorage.getItem(prefix + "active") : 1, select2 = (n) => {
  key2(n), localStorage.setItem(prefix + "active", n);
};
function read(n = active()) {
  let raw = localStorage.getItem(key2(n));
  return raw ? decode(raw) : null;
}
function verify(s2) {
  if (!s2 || ![1, 6].includes(s2.schema) || !Number.isInteger(s2.club) || !CLUBS[s2.club] || !Number.isInteger(s2.season) || s2.season < 1 || !Array.isArray(s2.history) || !Array.isArray(s2.weeks) || s2.weeks.length !== 22 || !s2.discipline || !Array.isArray(s2.plan?.starters) || new Set(s2.plan.starters).size !== 11 || s2.plan.starters.some((n) => !Number.isInteger(n) || n < 1 || n > 16) || !Number.isInteger(s2.plan.formation) || s2.plan.formation < 0 || s2.plan.formation > 9 || !["attack", "possession", "counter", "wing", "defend"].includes(s2.plan.order) || !["balanced", "left", "center", "right"].includes(s2.plan.lane))
    throw Error("\u5B58\u6863\u683C\u5F0F\u4E0D\u7B26\uFF0C\u8BF7\u9009\u62E9\u751F\u6DAF\u5B58\u6863");
  let fixtures = /* @__PURE__ */ new Set(), leagues = 0;
  for (let w of s2.weeks) {
    if (!["cup", "league"].includes(w.kind) || !Array.isArray(w.games) || !Number.isInteger(w.round)) throw Error("\u8D5B\u5386\u635F\u574F");
    let clubs2 = /* @__PURE__ */ new Set();
    if (w.kind === "league" && (leagues++, w.games.length !== 5))
      throw Error("\u8054\u8D5B\u573A\u6B21\u65E0\u6548");
    for (let f of w.games) {
      if (!/^((league)|(cup))-\d+-\d+$/.test(f.id) || fixtures.has(f.id)) throw Error("\u8D5B\u7A0B\u91CD\u590D");
      fixtures.add(f.id);
      for (let c of [f.home, f.away])
        if (!(c === null && w.kind === "cup")) {
          if (!Number.isInteger(c) || !CLUBS[c] || clubs2.has(c)) throw Error("\u8D5B\u7A0B\u51B2\u7A81");
          clubs2.add(c);
        }
      let r = f.result;
      if (r && (![r.home, r.away].every((n) => Number.isInteger(n) && n >= 0) || w.kind === "cup" && r.home === r.away && ![f.home, f.away].includes(r.penaltyWinner))) throw Error("\u6BD4\u8D5B\u8BB0\u5F55\u4E0D\u5B8C\u6574");
    }
  }
  if (leagues !== 18 || s2.schema === 6 && !s2.world) throw Error("\u5B58\u6863\u6570\u636E\u4E0D\u5B8C\u6574");
  if (validateLife(s2), validateSeason(s2), ensureCareer(s2), validateWorld(s2), validateDirector(s2), !Array.isArray(s2.inbox) || !s2.stats || !Number.isFinite(s2.day) || !Array.isArray(s2.manager.awards) || ![s2.manager.prestige].every((v) => Number.isInteger(v) && v >= 30 && v <= 100)) throw Error("\u6559\u7EC3\u6570\u636E\u4E0D\u5B8C\u6574");
  return s2;
}
function decode(raw, allowCopy = !1) {
  if (typeof raw != "string" || raw.length > 45e5) throw Error("\u6587\u4EF6\u592A\u5927\u6216\u4E0D\u662F\u6587\u672C\u5B58\u6863");
  let data2 = JSON.parse(raw, (k, v) => {
    if (["__proto__", "constructor", "prototype"].includes(k) || typeof v == "string" && /[<>]/.test(v)) throw Error("\u5B58\u6863\u542B\u65E0\u6548\u5B57\u6BB5");
    return v;
  });
  return allowCopy && data2?.career62 === 1 && !data2.career63 ? verify(copyFinished(data2)) : verify(data2);
}
var rescue = prefix + "previous";
function checkpoint() {
  let raw = localStorage.getItem(rescue);
  if (!raw) return null;
  try {
    return decode(raw);
  } catch {
    return null;
  }
}
function protect(raw) {
  if (raw) {
    try {
      decode(raw);
    } catch {
      return;
    }
    try {
      localStorage.setItem(rescue, raw);
    } catch {
      throw Error("\u65E0\u6CD5\u4FDD\u7559\u56DE\u9000\u70B9\uFF0C\u5DF2\u53D6\u6D88\u8986\u76D6\u3002\u8BF7\u5148\u5BFC\u51FA\u5B58\u6863\uFF0C\u91CA\u653E\u7A7A\u95F4\u540E\u91CD\u8BD5\u3002");
    }
  }
}
function persist(s2, n) {
  s2.savedAt = Date.now(), s2.revision = (s2.revision || 0) + 1;
  try {
    localStorage.setItem(key2(n), JSON.stringify(s2));
  } catch {
    throw Error("\u65E0\u6CD5\u4FDD\u5B58\uFF0C\u8BF7\u68C0\u67E5\u6D4F\u89C8\u5668\u5B58\u50A8\u7A7A\u95F4\u3002\u539F\u5B58\u6863\u672A\u88AB\u66FF\u6362\u3002");
  }
  return s2;
}
var lock = (n, fn) => globalThis.navigator?.locks ? navigator.locks.request(key2(n), fn) : Promise.resolve().then(fn);
function install(n, s2, expected = null) {
  return lock(n, () => {
    let old = localStorage.getItem(key2(n));
    if (old !== expected) throw Error("\u5B58\u6863\u521A\u521A\u53D1\u751F\u53D8\u5316\uFF0C\u8BF7\u5237\u65B0");
    return verify(s2), s2.session = id(), delete s2.matchToken, delete s2.warmToken, protect(old), persist(s2, n), select2(n), s2;
  });
}
function change2(edit, n = active(), expected = null, match = !1) {
  return lock(n, () => {
    let before = read(n);
    if (expected && (!before || expected.session !== before.session || expected.revision !== before.revision)) throw Error("\u53E6\u4E00\u9875\u9762\u5DF2\u4FEE\u6539\u6B64\u5B58\u6863\uFF0C\u8BF7\u5237\u65B0\u540E\u7EE7\u7EED");
    let priorSeason = before?.season, s2 = edit(before);
    return s2 ? (match || delete s2.matchToken, verify(s2), s2.season !== priorSeason && protect(rawSave(n)), persist(s2, n)) : null;
  });
}
function beginFixture(n, s2) {
  return change2((live) => {
    if (blocked(live)) throw Error("\u8BF7\u5148\u5904\u7406\u773C\u524D\u7684\u51B3\u5B9A");
    return live.matchToken = id(), live;
  }, n, s2, !0);
}
var rawSave = (n) => localStorage.getItem(key2(n));

// src/game/competition/office.js
var navs = { home: "\u529E\u516C\u5BA4", journal: "\u6267\u6559\u624B\u8BB0", mail: "\u6536\u4EF6\u7BB1", team: "\u7403\u961F", tactics: "\u6218\u672F", market: "\u5F15\u63F4", board: "\u8463\u4E8B\u4F1A", draft: "\u9009\u79C0", calendar: "\u65E5\u5386", league: "\u8D5B\u4E8B", news: "\u8DB3\u575B", boss: "\u5C65\u5386", save: "\u5B58\u6863" }, logo = '<div class="brand"><svg width="32" height="36" viewBox="0 0 32 36" fill="none" aria-hidden="true"><path d="M2 2H30V17Q30 26 16 34Q2 26 2 17Z" fill="#c7f77c"/><path d="M7 9H25M7 14H14V24M25 14H19V24" stroke="#15322b" stroke-width="3.6"/></svg><div>\u8DB3\u7403\u6218\u672F\u6559\u7EC3<small>\u804C\u4E1A\u751F\u6DAF\u3000/\u30006.6</small></div></div>';
function recover() {
  let backup = checkpoint();
  return backup ? card2("\u6700\u8FD1\u56DE\u9000\u70B9", "<p>" + CLUBS[backup.club] + " \xB7 \u7B2C " + backup.season + " \u5B63 \xB7 " + dateLabel(backup) + '\u3002\u8DE8\u5B63\u6216\u8986\u76D6\u5DF2\u6709\u5B58\u6863\u524D\u81EA\u52A8\u4FDD\u7559\u4E00\u4EFD\u3002\u4E09\u4E2A\u4F4D\u7F6E\u5171\u4EAB\uFF0C\u4E0B\u4E00\u6B21\u8986\u76D6\u4F1A\u66F4\u65B0\u8FD9\u4EFD\u5907\u4EFD\u3002</p><div class="actions">' + btn("rescue", "\u5BFC\u51FA\u56DE\u9000\u70B9") + slots.map((n) => btn("restore/" + n, "\u6062\u590D\u5230 0" + n)).join("") + "</div>") : "";
}
function files(open) {
  return slots.map((n) => {
    let t, broken = !1;
    try {
      t = read(n);
    } catch {
      broken = !0;
    }
    return '<section class="slot"><small>\u5B58\u6863 0' + n + (open && active() === n ? " \xB7 \u5F53\u524D" : "") + "</small><h3>" + (t ? CLUBS[t.club] : broken ? "\u5B58\u6863\u5F02\u5E38" : "\u7A7A\u5B58\u6863") + "</h3><p>" + (t ? esc(t.world.people[t.world.managerId].name) + " \xB7 \u7B2C " + t.season + " \u8D5B\u5B63<br>" + dateLabel(t) : "\u53EF\u65B0\u5EFA\u751F\u6DAF\u6216\u5BFC\u5165\u5907\u4EFD") + '</p><div class="actions">' + (t ? btn("load/" + n, "\u7EE7\u7EED", "primary") + btn("export/" + n, "\u5BFC\u51FA") : broken ? btn("export/" + n, "\u5BFC\u51FA\u539F\u6587\u4EF6") : "") + btn("new/" + n, t ? "\u91CD\u65B0\u5F00\u6863" : "\u65B0\u5EFA\u751F\u6DAF", t ? "" : n === 1 ? "primary" : "") + btn("import/" + n, "\u5BFC\u5165") + "</div></section>";
  }).join("");
}
function identity(c) {
  return '<div class="identity">' + mark2(c, "sm") + "<div><b>" + CLUBS[c] + " \xB7 " + "18 \u4EBA\u540D\u5355" + "</b><small>" + "10 \u652F\u4FF1\u4E50\u90E8 \xB7 18 \u8F6E\u8054\u8D5B \xB7 \u6BCF\u5E74 50 \u540D\u65B0\u4EBA" + "</small></div></div>";
}
function lobby(n) {
  return '<div class="lobby"><header>' + logo + '<a href="./index.html">\u53CB\u8C0A\u8D5B \u2197</a></header>' + (n ? '<form id="create"><small>\u65B0\u5EFA\u751F\u6DAF\u3000/\u3000\u5B58\u6863 0' + n + '</small><h1>\u7B7E\u7EA6\u6267\u6559</h1><label>\u4E3B\u6559\u7EC3\u59D3\u540D<input required id="coach" maxlength="18" placeholder="\u8F93\u5165\u59D3\u540D" value="\u6797\u6559\u7EC3"></label><label>\u6267\u6559\u4FF1\u4E50\u90E8<select id="club">' + opts(CLUBS, 0) + '</select></label><div id="club-note">' + identity(0) + '</div><label>\u4E16\u754C\u8BBE\u5B9A<select id="mode"><option value="classic">\u7ECF\u5178 \xB7 \u6CBF\u7528\u539F\u7248\u6BD4\u8D5B\u540D\u5355</option><option value="random">\u968F\u673A \xB7 \u7403\u961F\u5B9E\u529B\u548C\u7403\u5458\u80FD\u529B\u6709\u5DEE\u5F02</option></select></label><label>\u4E16\u754C\u79CD\u5B50<input type="number" min="1" max="4294967295" id="seed" value="' + (1 + Math.floor(Math.random() * 999999)) + '" required></label><p>10 \u652F\u7403\u961F \xB7 18 \u8F6E\u8054\u8D5B \xB7 \u5355\u573A\u6DD8\u6C70\u676F\u8D5B\u3002\u7B7E\u7EA6\u540E\u56FA\u5B9A\u6267\u6559\uFF0C\u5173\u7CFB\u3001\u7ECF\u5386\u3001\u5A01\u671B\u548C\u8363\u8A89\u8DE8\u5B63\u4FDD\u7559\u3002</p><div class="actions"><button class="primary" id="start-league">\u7B7E\u7EA6\u5E76\u53C2\u52A0\u9009\u79C0</button>' + btn("menu", "\u8FD4\u56DE") + "</div></form>" : '<div class="hero"><small>\u4E3B\u6559\u7EC3\u751F\u6DAF\u3000\u3000 10 \u652F\u7403\u961F\u3000/\u300018 \u8F6E\u8054\u8D5B\u3000/\u3000\u6DD8\u6C70\u676F\u8D5B</small><h1>\u4ECE\u7B2C\u4E00\u4EFD\u5408\u540C\u5F00\u59CB</h1><p>\u662F\u8BA9\u8001\u5C06\u518D\u8E22\u4E00\u5E74\uFF0C\u8FD8\u662F\u628A\u9996\u53D1\u7559\u7ED9\u521A\u51FA\u9053\u7684\u5C0F\u5C06\uFF1F<br>\u4ECE\u4F60\u7B7E\u7EA6\u7684\u90A3\u5929\u8D77\uFF0C\u8FD9\u652F\u7403\u961F\u7531\u4F60\u5E26\u3002</p><div class="crests">' + CLUBS.map((n2, c) => mark2(c, "sm")).join("") + '</div></div><div class="slots">' + files(!1) + "</div>" + recover() + "<p>\u672C\u673A\u81EA\u52A8\u5B58\u6863\u3002\u53EF\u5BFC\u5165 V6.3 \u5B58\u6863\uFF0C\u4E5F\u53EF\u4ECE\u5DF2\u5B8C\u8D5B\u7684 V6.2 \u63A5\u7EED\u4E0B\u4E00\u5B63\u3002\u6362\u8BBE\u5907\u524D\u8BF7\u5148\u5BFC\u51FA\u3002</p>") + "</div>";
}
function nextAction(s2) {
  if (s2.draft.active) return btn("go/draft", "\u53C2\u52A0\u9009\u79C0\u3000\u2192", "primary");
  if (waiting(s2)) return btn("go/mail", "\u5904\u7406\u51B3\u5B9A\u3000\u2192", "primary");
  let w = currentWeek(s2);
  return w ? s2.prepared !== w.kind + "-" + w.round ? btn("advance", "\u63A8\u8FDB\u65E5\u5386\u3000\u2192", "primary") : mine(s2, w) ? btn("play", "\u6267\u6559\u672C\u573A\u3000\u2192", "primary") : btn("simulate", "\u5B8C\u6210\u672C\u8F6E\u3000\u2192", "primary") : btn("next", "\u8FDB\u5165\u4E0B\u4E00\u8D5B\u5B63\u3000\u2192", "primary");
}
function score(f) {
  return f.away === null ? "\u8F6E\u7A7A" : f.result ? f.result.home + " \u2013 " + f.result.away + (f.result.penalties ? "\uFF08\u70B9\u7403 " + f.result.penalties.join("\u2013") + "\uFF09" : "") : "VS";
}
function standings(s2, short = !1) {
  let rows3 = table(s2), pos2 = rows3.findIndex((t) => t.club === s2.club), lo = short ? Math.max(0, Math.min(pos2 - 2, 5)) : 0;
  return grid(short ? ["#", "\u7403\u961F", "\u8D5B", "\u51C0\u80DC", "\u5206"] : ["#", "\u7403\u961F", "\u8D5B", "\u80DC", "\u5E73", "\u8D1F", "\u5F97", "\u5931", "\u51C0\u80DC", "\u5206"], rows3.slice(lo, short ? lo + 5 : 10).map((t, i) => row([lo + i + 1, btn("clubNews/" + t.club, CLUBS[t.club], "link"), t.played, ...short ? [] : [t.w, t.d, t.l, t.gf, t.ga], t.gf - t.ga, "<b>" + t.pts + "</b>"], s2.club === t.club)));
}
function mail(s2, short, only = !1) {
  return s2.draft.active ? "<p>\u8BF7\u5148\u8865\u9F50\u6CE8\u518C\u540D\u5355\u3002</p>" + nextAction(s2) : [...s2.inbox].sort((a, b) => +!!(b.choices && !b.answer) - +!!(a.choices && !a.answer)).slice(0, only ? 1 : short ? 3 : void 0).map((m) => "<article><small>" + dateLabel(s2, m.day) + "</small><h4>" + esc(m.title) + "</h4><p>" + esc(m.body) + "</p>" + (m.arc != null ? scene2(s2, m) : "") + (m.arc == null && m.uid && s2.world.clubs[s2.club].shirts.includes(m.uid) ? btn("profile/" + (s2.world.clubs[s2.club].shirts.indexOf(m.uid) + 1), "\u67E5\u770B\u7403\u5458", "link") : "") + (m.answer ? "<strong>\u5DF2\u9009\u62E9\u3000" + esc(m.answer) + "</strong>" + (m.resolution ? "<p>" + esc(m.resolution) + "</p>" : "") : m.choices && m !== waiting(s2) ? "<small>\u8BF7\u5148\u5904\u7406\u4E0A\u65B9\u7684\u51B3\u5B9A</small>" : m.choices ? '<div class="actions">' + m.choices.map(([k, t]) => btn("answer/" + m.id + "/" + k, esc(t))).join("") + "</div>" : "") + "</article>").join("") || "<p>\u6682\u65E0\u6D88\u606F</p>";
}
function home(s2) {
  let w = currentWeek(s2), f = mine(s2, w), t = s2.world.clubs[s2.club], rows3 = table(s2), rank = rows3.findIndex((r) => r.club === s2.club), action = s2.prepared === w?.kind + "-" + w?.round, headline = w ? '<div class="line"><small>' + label(w) + "\u3000 /\u3000" + dateLabel(s2, matchDay(w)) + "</small><small>" + (f ? s2.club === f.home ? "\u4E3B\u573A" : "\u5BA2\u573A" : "\u672C\u8F6E") + "</small></div>" + (f ? '<div class="versus"><div>' + mark2(f.home) + "<b>" + CLUBS[f.home] + "</b></div><i>VS</i><div>" + mark2(f.away) + "<b>" + CLUBS[f.away] + "</b></div></div>" : "<h2>" + (w.games.some((g) => g.result && [g.home, g.away].includes(s2.club)) ? "\u672C\u961F\u6BD4\u8D5B\u5DF2\u7ED3\u675F" : "\u672C\u8F6E\u6CA1\u6709\u672C\u961F\u6BD4\u8D5B") + "</h2>") + '<div class="actions">' + nextAction(s2) + (f && action ? btn("simulate", "\u4EA4\u7ED9\u52A9\u6559\u5E76\u5B8C\u6210\u672C\u8F6E") : "") + btn("go/tactics", "\u8C03\u6574\u6218\u672F") + "</div>" : "<small>\u8D5B\u5B63\u56DE\u987E</small><h2>\u8054\u8D5B\u7B2C " + (rank + 1) + " \u540D</h2><p>\u8054\u8D5B\u51A0\u519B\u3000" + CLUBS[rows3[0].club] + "\u3000 /\u3000 \u676F\u8D5B\u51A0\u519B\u3000" + CLUBS[cupWinner(s2)] + "</p><p>\u5E74\u5EA6\u6700\u4F73\u6559\u7EC3\u3000" + esc(s2.bestName || s2.world.people[s2.world.clubs[s2.best].boss]?.name) + "</p>" + nextAction(s2), games3 = s2.weeks.flatMap((w2) => w2.games.filter((g) => g.result && [g.home, g.away].includes(s2.club))).slice(-5).reverse();
  return '<div class="metrics">' + [["\u8054\u8D5B\u6392\u540D", rows3[rank].played ? rank + 1 + " / 10" : "\u672A\u8D5B"], ["\u8054\u8D5B\u79EF\u5206", rows3[rank].pts], ["\u8D5B\u5B63\u76EE\u6807", "\u524D " + t.target + " \u540D"], ["\u672C\u5B63\u5A01\u671B\u70B9", fmt(s2.points)]].map(([a, b]) => "<div><small>" + a + "</small><b>" + b + "</b></div>").join("") + '</div><div class="cols"><div>' + (waiting(s2) ? '<section class="urgent"><small>\u7B49\u5F85\u4F60\u7684\u51B3\u5B9A</small>' + mail(s2, !0, !0) + "</section>" : "") + '<div class="match">' + headline + (action && s2.world.parallel ? "<small data-warm></small>" : "") + "</div>" + (waiting(s2) ? "" : desk(s2)) + (waiting(s2) ? "" : card2("\u6700\u65B0\u6D88\u606F", mail(s2, !0), btn("go/mail", "\u6536\u4EF6\u7BB1 \u2197", "link"))) + "</div><div>" + card2("\u8054\u8D5B\u6392\u540D", standings(s2, !0), btn("go/league", "\u5168\u699C \u2197", "link")) + card2("\u8FD1\u671F\u8D5B\u679C", games3.length ? games3.map((g) => '<div class="result"><span>' + CLUBS[g.home] + "</span><b>" + score(g) + "</b><span>" + CLUBS[g.away] + "</span></div>").join("") : "<p>\u65B0\u8D5B\u5B63\u5C1A\u672A\u5F00\u8D5B</p>") + "</div></div>";
}
function tactics(s2) {
  let p = s2.plan, formation = PLAYER_DATA.formations[p.formation], w = currentWeek(s2), choices = Array.from({ length: 16 }, (_, i) => i + 1), roster3 = p.starters.map((n, i) => {
    let players = Object.fromEntries(choices.filter((m) => keep(m) === (i === 0)).map((m) => [m, m + " " + member(s2, s2.club, m).name + (w && ban(s2, w.kind, s2.club, m) ? " \xB7 \u505C\u8D5B" : "")]));
    return '<div class="line starter"><small>' + formation.roles[i] + "</small>" + select("starter/" + i, players, n) + "</div>";
  }).join(""), pitch = '<div class="pitch"><div class="circle"></div>' + formation.cells.map(([x, y], i) => '<div class="dot" style="left:' + (10 + y * 10) + "%;top:" + (92 - x * 7.6) + '%"><b>' + p.starters[i] + "</b><small>" + esc(member(s2, s2.club, p.starters[i]).name) + "</small></div>").join("") + "</div>";
  return card2("\u6BD4\u8D5B\u8BA1\u5212", '<div class="actions">\u9635\u578B ' + select("formation", PLAYER_DATA.formations.map((a) => a.name), p.formation) + " \u6218\u672F " + select("order", orders, p.order) + " \u65B9\u5411 " + select("lane", lanes, p.lane) + btn("suggest", "\u91C7\u7528\u52A9\u6559\u9996\u53D1") + "</div>") + '<div class="cols">' + pitch + card2("\u9996\u53D1\u9635\u5BB9", roster3 + "<p>\u9009\u62E9\u9996\u53D1\u961F\u5458\u4F1A\u4EA4\u6362\u4F4D\u7F6E\u3002\u505C\u8D5B\u7403\u5458\u7531\u52A9\u6559\u4E34\u65F6\u66FF\u8865\u3002</p>") + "</div>";
}
function team(s2, pick2) {
  let t = s2.world.clubs[s2.club], w = currentWeek(s2), uid = t.shirts[pick2 - 1], p = s2.world.people[uid], alternatives = Object.fromEntries(t.shirts.map((id2, i) => [i + 1, i + 1 + " " + s2.world.people[id2].name]).filter(([n]) => n !== pick2 && keep(n) === keep(pick2))), rows3 = t.shirts.map((id2, i) => {
    let n = i + 1, a = s2.world.people[id2], stats2 = s2.stats[id2], banCount = w ? ban(s2, w.kind, s2.club, n) : 0;
    return row([n, btn("player/" + n, esc(a.name), "link"), esc(a.primaryPos), age(a, s2.season), Math.round(availableEnergy(s2, w, s2.club, n)) + "%", s2.life?.people?.[a.id]?.out ? "\u8BF7\u5047" : banCount ? "\u505C " + banCount : n > 16 ? "\u50A8\u5907" : s2.plan.starters.includes(n) ? "\u9996\u53D1" : "\u66FF\u8865", stats2?.games || 0, stats2?.goals || 0, stats2?.assists || 0], n === pick2);
  }), attrs = ["\u8DD1\u52A8", "\u5E26\u7403", "\u4F53\u80FD", "\u4F20\u7403", "\u505C\u7403", "\u76D8\u5E26", "\u5C04\u95E8", "\u62A2\u65AD", "\u8EAB\u4F53", "\u7CBE\u795E", "\u5934\u7403", "\u5B88\u95E8"], prefs = ["\u4F20\u7403 / \u5E26\u7403", "\u7A33\u5065 / \u5192\u9669", "\u4F20\u7403 / \u5C04\u95E8", "\u7559\u5B88 / \u524D\u63D2", "\u7AD9\u4F4D / \u4E0A\u62A2", "\u5185\u6536 / \u62C9\u8FB9", "\u81EA\u4E3B / \u670D\u4ECE", "\u8C28\u614E / \u51F6\u72E0"], stats = s2.history.slice().reverse().flatMap((h) => (h.stats || []).filter((a) => a[0] === uid).map(([, c, n, g, go, as]) => row([h.season, CLUBS[c], n, g, go, as])));
  return '<div class="teamcols">' + card2("\u6CE8\u518C\u540D\u5355", grid(["\u53F7", "\u59D3\u540D", "\u4F4D\u7F6E", "\u5E74\u9F84", "\u4E0B\u573A\u4F53\u80FD", "\u89D2\u8272", "\u573A", "\u7403", "\u52A9"], rows3) + "<p>1\u201316 \u53F7\u8FDB\u5165\u6BD4\u8D5B\u540D\u5355\u3002\u9009\u62E9\u961F\u5458\u540E\u53EF\u4EA4\u6362\u53F7\u7801\uFF0C\u95E8\u5C06\u53EA\u80FD\u4E0E\u95E8\u5C06\u4E92\u6362\u3002\u51FA\u573A\u3001\u8FDB\u7403\u4E0E\u76F4\u63A5\u52A9\u653B\u7EDF\u8BA1\u542B\u676F\u8D5B\u3002</p>") + "<div>" + card2("\u7403\u5458\u6863\u6848 \xB7 " + pick2 + " \u53F7", playerCard(s2, p) + '<div class="attrs">' + p.attributes.map((a, i) => "<div>" + attrs[i] + " <b>" + a + "</b></div>").join("") + "</div><details><summary>\u4E2A\u4EBA\u504F\u597D</summary>" + Object.entries(p.preferences).map(([k, val], i) => "<p>" + prefs[i] + "\u3000" + (val > 0 ? "+" : "") + val + "</p>").join("") + '</details><div class="actions"><select id="swap">' + opts(alternatives, null) + "</select>" + btn("swap", "\u4EA4\u6362\u53F7\u7801") + "</div><small>\u4E0E\u50A8\u5907\u961F\u5458\u4EA4\u6362\u65F6\uFF0C\u63A5\u66FF\u5BF9\u65B9\u7684\u540D\u5355\u4F4D\u7F6E\u3002</small>") + (stats.length ? card2("\u5386\u5E74\u8868\u73B0", grid(["\u5B63", "\u7403\u961F", "\u53F7", "\u573A", "\u7403", "\u52A9"], stats)) : "") + "</div></div>";
}
function calendar(s2) {
  let w = currentWeek(s2);
  return card2("\u8D5B\u5B63\u65E5\u5386", s2.weeks.map((a) => {
    let f = a.games.find((g) => [g.home, g.away].includes(s2.club)), line = f ? f.away === null ? "\u672C\u8F6E\u8F6E\u7A7A" : CLUBS[f.home] + "\u3000" + score(f) + "\u3000" + CLUBS[f.away] : a.games.length ? "\u65E0\u672C\u961F\u6BD4\u8D5B" : "\u5BF9\u9635\u5F85\u5B9A";
    return '<details class="fixture ' + (w === a ? "today" : "") + '"><summary>' + dateLabel(s2, matchDay(a)).slice(5) + "\u3000" + label(a) + "\u3000" + line + "</summary>" + a.games.map((g) => "<p>" + CLUBS[g.home] + "\u3000" + score(g) + "\u3000" + (CLUBS[g.away] || "") + "</p>" + gameNotes(s2, g)).join("") + "</details>";
  }).join(""), nextAction(s2));
}
function league(s2) {
  let cups = s2.weeks.filter((w) => w.kind === "cup").map((w) => "<h4>" + label(w) + "</h4>" + w.games.filter((f) => f.away !== null).map((f) => '<div class="result"><span>' + CLUBS[f.home] + "</span><b>" + score(f) + "</b><span>" + CLUBS[f.away] + "</span></div>").join("")).join(""), scorers = Object.entries(s2.stats).sort(([, a], [, b]) => b.goals - a.goals || b.assists - a.assists).slice(0, 8), history = s2.history.slice().reverse().map((h) => "<details><summary>\u7B2C " + h.season + " \u8D5B\u5B63\u3000\u8054\u8D5B " + CLUBS[h.league] + "\u3000\u676F\u8D5B " + CLUBS[h.cup] + "</summary>" + (h.table ? grid(["#", "\u7403\u961F", "\u8D5B", "\u80DC", "\u5E73", "\u8D1F", "\u5206"], h.table.map((r, i) => row([i + 1, CLUBS[r.club], r.played, r.w, r.d, r.l, r.pts], r.club === s2.club))) : "<p>\u65E7\u7248\u53EA\u4FDD\u7559\u51A0\u519B\u8D44\u6599\u3002</p>") + "</details>").join("");
  return '<div class="cols"><div>' + card2("\u8054\u8D5B\u79EF\u5206\u699C", standings(s2)) + card2("\u5386\u5C4A\u8D5B\u4E8B", history || "<p>\u7B2C\u4E00\u8D5B\u5B63\u8FDB\u884C\u4E2D</p>") + "</div><div>" + card2("\u676F\u8D5B", cups) + card2("\u5C04\u624B\u699C \xB7 \u542B\u676F\u8D5B", grid(["\u7403\u5458", "\u7403\u961F", "\u573A", "\u7403", "\u52A9"], scorers.map(([uid, a]) => row([reportLink(s2, uid), Object.keys(a.teams).map((k) => CLUBS[k]).join(" / "), a.games, a.goals, a.assists])))) + "</div></div>" + card2("\u8D5B\u5236\u8BF4\u660E", "<p>\u8054\u8D5B\u4E3B\u5BA2\u573A\u5404\u4EA4\u624B\u4E00\u6B21\u3002\u80DC 3 \u5206\uFF0C\u5E73 1 \u5206\u3002\u4F9D\u6B21\u6BD4\u8F83\u79EF\u5206\u3001\u51C0\u80DC\u7403\u3001\u8FDB\u7403\u3001\u540C\u5206\u961F\u4E4B\u95F4\u7684\u79EF\u5206\u3001\u51C0\u80DC\u7403\u3001\u8FDB\u7403\u3001\u603B\u80DC\u573A\u3001\u56FA\u5B9A\u7F16\u53F7\u3002\u676F\u8D5B\u6253\u5E73\u76F4\u63A5\u70B9\u7403\u3002</p><p>\u8054\u8D5B\u7D2F\u8BA1\u4E94\u573A\u9886\u9EC4\u505C\u4E0B\u4E00\u573A\u8054\u8D5B\u3002\u7EA2\u724C\u505C\u4E0B\u4E00\u573A\u540C\u9879\u8D5B\u4E8B\uFF0C\u8F6E\u7A7A\u4E0D\u62B5\u505C\u8D5B\u3002\u4F53\u80FD\u6BCF\u5929\u6062\u590D 7.5\u3002\u5E74\u5EA6\u6700\u4F73\u6559\u7EC3\u53D6\u524D\u4E09\u540D\u4E2D\u8F83\u5F00\u5B63\u5B9E\u529B\u6392\u540D\u63D0\u5347\u6700\u591A\u8005\uFF0C\u63D0\u5347\u76F8\u540C\u65F6\u53D6\u8054\u8D5B\u540D\u6B21\u8F83\u9AD8\u8005\u3002</p>");
}
function office(s2, tab2, slot2, pick2, state) {
  let me = s2.world.people[s2.world.managerId], t = s2.world.clubs[s2.club], main = () => ({ journal: () => lifeLog(s2), draft: () => draftView(s2, state), board: () => board(s2), market: () => marketView(s2, state), news: () => logView(s2, state), home: () => home(s2), team: () => team(s2, pick2), mail: () => card2("\u6536\u4EF6\u7BB1", mail(s2, !1)), tactics: () => tactics(s2), calendar: () => calendar(s2), league: () => league(s2), boss: () => honours(s2), save: () => '<div class="slots">' + files(!0) + "</div>" + recover() + card2("\u6F14\u7B97\u8BBE\u7F6E", "<p>\u8FDB\u5165\u6BD4\u8D5B\u65E5\u540E\uFF0C\u7A7A\u95F2\u65F6\u63D0\u524D\u6F14\u7B97\u5176\u4ED6\u7403\u961F\u7684\u6BD4\u8D5B\u3002\u4E0D\u4F1A\u66FF\u4F60\u8E22\u672C\u961F\u6BD4\u8D5B\uFF0C\u70B9\u51FB\u5B8C\u6210\u672C\u8F6E\u540E\u624D\u4FDD\u5B58\u7ED3\u679C\u3002\u82E5\u8BBE\u5907\u53D1\u70ED\u6216\u6BD4\u8D5B\u4E0D\u6D41\u7545\uFF0C\u53EF\u968F\u65F6\u56DE\u5230\u8FD9\u91CC\u5173\u95ED\u3002</p>" + btn("parallel", s2.world.parallel ? "\u540C\u6B65\u6F14\u7B97 \xB7 \u5DF2\u5F00" : "\u540C\u6B65\u6F14\u7B97 \xB7 \u5DF2\u5173")) + card2("\u672C\u673A\u5B58\u6863", '<p>\u6BCF\u573A\u8D5B\u679C\u548C\u7BA1\u7406\u51B3\u5B9A\u81EA\u52A8\u4FDD\u5B58\u3002\u6BD4\u8D5B\u4E2D\u9000\u51FA\u4F1A\u56DE\u5230\u8D5B\u524D\u3002\u5BFC\u5165\u524D\u53EF\u5148\u5BFC\u51FA\u5F53\u524D\u8FDB\u5EA6\u3002</p><div class="actions">' + btn("copy", "\u53E6\u5B58\u5230\u7A7A\u6863") + btn("menu", "\u8FD4\u56DE\u4E3B\u83DC\u5355") + "</div>") })[tab2]();
  s2.draft.active && tab2 !== "save" && (tab2 = "draft");
  let unread = s2.inbox.filter((m) => !m.read || m.choices && !m.answer).length;
  return '<div class="shell"><aside>' + logo + "<nav>" + Object.entries(navs).filter(([k]) => !s2.draft.active || k === "draft" || k === "save").map(([key3, label2]) => {
    let n = key3 === "mail" ? unread : 0;
    return btn("go/" + key3, label2 + (n ? " <em>" + n + "</em>" : ""), tab2 === key3 ? "chosen" : "");
  }).join("") + '</nav><a href="./index.html">\u53CB\u8C0A\u8D5B \u2197</a><small>\u5B58\u6863 0' + slot2 + ' \xB7 \u81EA\u52A8\u4FDD\u5B58</small></aside><main><header><div class="club">' + mark2(s2.club, "sm") + "<div><b>" + esc(t.name) + "</b><small>" + esc(me.name) + " \xB7 \u7B2C " + s2.season + ' \u8D5B\u5B63</small></div></div><div class="actions"><div class="date">' + dateLabel(s2) + "</div>" + (tab2 === "draft" && s2.draft.active ? "" : nextAction(s2)) + "</div></header>" + alertBar(s2) + '<div class="line title"><h2>' + navs[tab2] + '</h2></div><div id="body">' + main() + '</div></main><dialog id="player-info" aria-label="\u7403\u5458\u5C65\u5386"></dialog></div>' + popup(s2);
}

// src/game/competition/career.js
var blank = () => ({ filter: 0, pos: -1, uid: "", out: "", newsClub: -1, newsKind: "all" }), view = blank(), app = document.getElementById("app"), notice = document.getElementById("notice"), upload = document.getElementById("upload"), s = null, tab = "home", pick = 1, busy = !1, slot = 1, formSlot = 0, importSlot, timeout, stop = !1;
function tell(message2, keep3 = !1) {
  clearTimeout(timeout), notice.textContent = message2, keep3 || (timeout = setTimeout(() => {
    notice.textContent = "";
  }, 4500));
}
var browsing = !1;
function render() {
  app.innerHTML = s ? office(s, tab, slot, pick, view) : lobby(formSlot), paintHeads();
  let dialog = app.querySelector("#life-scene");
  if (dialog) {
    cancelWarm(), dialog.addEventListener("cancel", (e) => e.preventDefault()), dialog.showModal();
    return;
  }
  if (browsing || document.querySelector(".working"))
    for (let el of app.querySelectorAll("select,input,button,a"))
      /^(go|profile|scout|close|player|clubNews)(\/|$)/.test(el.dataset.do || "") || (el.tagName === "A" ? el.removeAttribute("href") : el.disabled = !0);
  else try {
    warm2(s, s && currentWeek(s));
  } catch {
    cancelWarm();
  }
}
function load(n) {
  let value = read(n);
  if (!value) throw Error("\u6B64\u5B58\u6863\u4E0D\u5B58\u5728");
  select2(n), slot = n, view = blank(), s = value, formSlot = 0, tab = "home", pick = 1, render();
}
async function commit(edit) {
  s = await change2((live) => (edit(live), live), slot, s);
}
function free() {
  let n = slots.find((k) => !rawSave(k));
  if (!n) throw Error("\u9700\u8981\u4E00\u4E2A\u7A7A\u6863\u3002\u53EF\u4EE5\u5148\u5BFC\u51FA\u5907\u4EFD\uFF0C\u518D\u9009\u62E9\u8981\u8986\u76D6\u7684\u4F4D\u7F6E\u3002");
  return n;
}
async function write(n, value) {
  let raw = rawSave(n);
  raw && !confirm("\u5C06\u8986\u76D6\u5B58\u6863 0" + n + "\u3002\u53EF\u8BFB\u7684\u65E7\u8FDB\u5EA6\u5C06\u6210\u4E3A\u552F\u4E00\u7684\u56DE\u9000\u70B9\uFF0C\u786E\u8BA4\u8986\u76D6\uFF1F") || (await install(n, value, raw), load(n));
}
async function run(fn) {
  if (!busy) {
    busy = !0, app.setAttribute("aria-busy", "true");
    try {
      await fn();
    } catch (e) {
      if (s) try {
        s = read(slot), render();
      } catch {
      }
      tell("\u64CD\u4F5C\u672A\u5B8C\u6210\u3002" + e.message, !0);
    } finally {
      busy = !1, app.removeAttribute("aria-busy"), s && tab === "boss" && render();
    }
  }
}
async function simulate() {
  let w = currentWeek(s);
  if (!w || waiting(s) || s.prepared !== w.kind + "-" + w.round || mine(s, w) && !confirm("\u672C\u573A\u7531\u52A9\u6559\u6309\u5F53\u524D\u9635\u5BB9\u548C\u6218\u672F\u5E26\u961F\uFF0C\u7ED3\u675F\u540E\u81EA\u52A8\u4FDD\u5B58\u3002\u7EE7\u7EED\uFF1F")) return;
  let games3 = w.games.filter((f) => f.away !== null && !f.result), start = structuredClone(s);
  start.life && (start.life = { people: Object.fromEntries(Object.entries(start.life.people).filter(([, p]) => p.out).map(([id2, p]) => [id2, { out: p.out }])) }), start.history = [], start.inbox = [], start.stats = {}, stop = !1;
  let cursor = 0, done = 0, failed = null, queue = Promise.resolve();
  games3.sort((a, b) => Number([b.home, b.away].includes(s.club)) - Number([a.home, a.away].includes(s.club)));
  let supplied = takeWarm(start, w, games3), box = document.createElement("div");
  box.className = "working", box.innerHTML = '<div><small>\u6BD4\u8D5B\u65E5</small><h3></h3><progress max="' + games3.length + '"></progress><p>\u6BCF\u573A\u72EC\u7ACB\u4FDD\u5B58\uFF0C\u505C\u6B62\u540E\u53EF\u7EE7\u7EED\u3002</p><button>\u672C\u573A\u7ED3\u675F\u540E\u505C\u6B62</button> <button class="browse">\u8FB9\u7B49\u8FB9\u67E5\u770B\u7403\u961F</button></div>';
  let lines = games3.map((f) => {
    let item = document.createElement("div");
    item.className = "live-line";
    for (let text of [CLUBS[f.home], "\u5F85\u8D5B", CLUBS[f.away]]) {
      let span = document.createElement("span");
      span.textContent = text, item.append(span);
    }
    return box.querySelector("progress").before(item), item.children[1];
  });
  document.body.append(box), box.querySelector("button").onclick = () => {
    stop = !0, box.querySelector("button").disabled = !0;
  };
  let toggle = box.querySelector(".browse");
  toggle.onclick = () => {
    browsing = !browsing, box.classList.toggle("small", browsing), toggle.textContent = browsing ? "\u67E5\u770B\u8D5B\u51B5" : "\u8FB9\u7B49\u8FB9\u67E5\u770B\u7403\u961F", browsing && (tab = "team", render(), window.scrollTo(0, 0));
  };
  function progress() {
    box.querySelector("h3").textContent = "\u6B63\u5728\u6F14\u7B97\u3000" + done + " / " + games3.length, box.querySelector("progress").value = done;
  }
  progress();
  async function lane() {
    let worker;
    try {
      for (; !stop && !failed && cursor < games3.length; ) {
        let i = cursor++, fixture = games3[i];
        lines[i].textContent = supplied[i]?.then ? "\u6F14\u7B97\u4E2D" : supplied[i] ? "\u540C\u6B65\u4E2D" : "\u6BD4\u8D5B\u4E2D";
        let result = await supplied[i] || await solve(worker ??= new Worker("./career-worker.js"), start, w, fixture);
        queue = queue.then(() => commit((live) => {
          if (live.season !== start.season || !recordResult(live, fixture.id, result)) throw Error("\u8D5B\u7A0B\u53D1\u751F\u53D8\u5316\uFF0C\u5DF2\u505C\u6B62");
        })), await queue, done++, progress(), lines[i].textContent = result.home + " \u2013 " + result.away;
      }
    } catch (e) {
      failed = e;
    } finally {
      worker?.terminate();
    }
  }
  let concurrency = Math.min(games3.length, (navigator.hardwareConcurrency || 2) >= 6 ? 3 : 2);
  try {
    if (await Promise.all(Array.from({ length: concurrency }, lane)), failed) throw failed;
  } finally {
    cancelWarm(), browsing = !1, box.remove();
  }
  tab = "home", render(), tell("\u5DF2\u4FDD\u5B58 " + done + " \u573A\u6BD4\u8D5B");
}
app.addEventListener("submit", (e) => {
  e.preventDefault(), e.target.id === "create" && run(async () => {
    let coach = document.querySelector("#coach").value.trim();
    if (!coach || /[<>]/.test(coach)) throw Error("\u8BF7\u8F93\u5165\u6709\u6548\u59D3\u540D");
    let seed = Number(document.querySelector("#seed").value), mode = document.querySelector("#mode").value;
    await write(formSlot, createSeason(Number(document.querySelector("#club").value), seeded(seed), null, { coach, seed, mode }));
  });
});
app.addEventListener("change", (e) => {
  if (e.target.id === "club") {
    document.getElementById("club-note").innerHTML = identity(+e.target.value);
    return;
  }
  let field = e.target.dataset.pick;
  if (!field || !s) return;
  let val = e.target.value;
  run(async () => {
    if (["marketFilter", "marketPos", "out", "newsKind", "newsClub"].includes(field)) {
      field === "marketFilter" && (view.filter = +val), field === "marketPos" && (view.pos = +val), field === "out" && (view.out = val), field === "newsClub" && (view.newsClub = +val), field === "newsKind" && (view.newsKind = val), field.startsWith("market") && (view.out = view.uid = ""), render();
      return;
    }
    await commit((live) => {
      let plan = live.plan;
      if (field.startsWith("starter/")) {
        let i = Number(field.split("/")[1]), j = plan.starters.indexOf(+val);
        j >= 0 && (plan.starters[j] = plan.starters[i]), plan.starters[i] = +val;
      } else ["formation", "order", "lane"].includes(field) && (plan[field] = field === "formation" ? +val : val);
    }), render();
  });
});
upload.onchange = () => run(async () => {
  let file = upload.files[0];
  if (upload.value = "", !file) return;
  if (file.size > 5e6) throw Error("\u6587\u4EF6\u8FC7\u5927\uFF0C\u8BF7\u9009\u62E9\u751F\u6DAF JSON");
  let raw = await file.text(), prior = JSON.parse(raw)?.career62 === 1;
  prior && !confirm("\u5C06\u590D\u5236\u5DF2\u5B8C\u8D5B\u7684 V6.2 \u751F\u6DAF\u5E76\u8FDB\u5165\u4E0B\u8D5B\u5B63\u3002\u5148\u4FDD\u7559\u6BCF\u961F 1\u201318 \u53F7\uFF0C19\u201323 \u53F7\u8F6C\u5165\u81EA\u7531\u5E02\u573A\uFF0C\u518D\u7ED3\u7B97\u9000\u5F79\u4E0E\u5408\u540C\u3002\u65E7\u4FE1\u4EFB\u6362\u4E3A\u53CC\u65B9\u5173\u7CFB\uFF0C\u8BAD\u7EC3\u8FDB\u5EA6\u548C\u672A\u5B8C\u6210\u7684\u4E8B\u9879\u4E0D\u7EE7\u627F\u3002\u539F\u6587\u4EF6\u4E0D\u53D8\u3002\u7EE7\u7EED\uFF1F") || await write(importSlot, decode(raw, prior));
});
app.addEventListener("click", (e) => {
  let b = e.target.closest("button[data-do],button[data-award]");
  if (!b) return;
  let [cmd, a, value] = (b.dataset.do || "claim").split("/");
  if (browsing && busy) {
    if (cmd === "scout") {
      let d = document.getElementById("player-info");
      d.innerHTML = inspectPlayer(s, a), d.showModal(), paintHeads();
      return;
    }
    if (cmd === "close") {
      document.getElementById("player-info").close();
      return;
    }
    if (cmd === "go") tab = a;
    else if (cmd === "player" || cmd === "profile")
      tab = "team", pick = +a;
    else if (cmd === "clubNews")
      tab = "news", view.newsClub = +a, view.newsKind = "all";
    else return;
    render(), window.scrollTo(0, 0);
    return;
  }
  run(async () => {
    if (cmd === "lifeReply") {
      await commit((l) => response(l, +a, +value)), render();
      return;
    }
    if (cmd === "lifeOk") {
      await commit((l) => {
        l.life.note = null;
      }), tab = "home", render();
      return;
    }
    if (cmd === "chapter") {
      await commit((l) => resolveChapter(l, +a, +value)), render();
      return;
    }
    if (!(s && blocked(s))) {
      if (cmd === "ackLife") {
        await commit((l) => {
          l.life.badges = [];
        }), render();
        return;
      }
      if (cmd === "exportLife") {
        exportHistory(s);
        return;
      }
      if (cmd === "play" || cmd === "simulate") {
        let urgent = plans(s).filter((q) => q.final);
        if (urgent.length && !confirm(urgent.map((q) => q.name).join("\u3001") + "\u53EA\u5269\u672C\u573A\u53EF\u4EE5\u5151\u73B0\u627F\u8BFA\uFF0C\u5C1A\u672A\u9996\u53D1\u3002\u82E5\u672A\u5B9E\u9645\u767B\u573A\u5C06\u5931\u7EA6\u3002\u4ECD\u7136\u5F00\u59CB\u6BD4\u8D5B\uFF1F")) return;
      }
      if (cmd === "menu") {
        formSlot = 0, s = null, render();
        return;
      }
      if (cmd === "load") {
        load(+a);
        return;
      }
      if (cmd === "new") {
        s = null, formSlot = +a, render();
        return;
      }
      if (cmd === "copy") {
        await write(free(), decode(JSON.stringify(s)));
        return;
      }
      if (cmd === "import") {
        importSlot = +a, upload.click();
        return;
      }
      if (cmd === "restore") {
        let old = checkpoint();
        if (!old) throw Error("\u56DE\u9000\u70B9\u4E0D\u53EF\u7528");
        await write(+a, old);
        return;
      }
      if (cmd === "export" || cmd === "rescue") {
        let link4 = document.createElement("a");
        link4.href = URL.createObjectURL(new Blob([cmd === "rescue" ? JSON.stringify(checkpoint()) : rawSave(+a)], { type: "application/json" })), link4.download = cmd === "rescue" ? "Football-V63-previous.json" : "Football-V6-save-" + a + ".json", link4.click(), setTimeout(() => URL.revokeObjectURL(link4.href), 5e3);
        return;
      }
      if (cmd === "intent") {
        let d = document.getElementById("player-info"), out = b.dataset.do.split("/")[3] || "";
        d.innerHTML = petition(s, a, value, out), d.showModal();
        let input = d.querySelector("#points");
        input && (input.oninput = () => {
          d.querySelector("#points-label").textContent = fmt(+input.value), d.querySelector("#support").textContent = "\u8463\u4E8B\u4F1A\u652F\u6301 " + Math.round(preview(s, a, value, +input.value, out).priority * 100) + "%";
        });
        return;
      }
      if (cmd === "send") {
        let points = +document.getElementById("points").value, out = b.dataset.do.split("/")[3] || "", result;
        await commit((l) => {
          if (result = request(l, a, value, points, out), !result) throw Error("\u7533\u8BF7\u6761\u4EF6\u6709\u53D8\u5316");
        }), view = blank(), tab = "board", render(), tell(result.detail), window.scrollTo(0, 0);
        return;
      }
      if (cmd === "scout") {
        let dialog = document.getElementById("player-info");
        dialog.innerHTML = inspectPlayer(s, a), dialog.open || dialog.showModal(), paintHeads();
        return;
      }
      if (cmd === "close") {
        document.getElementById("player-info").close();
        return;
      }
      if (cmd === "clubNews") {
        view.newsClub = +a, view.newsKind = "all", tab = "news", render(), window.scrollTo(0, 0);
        return;
      }
      if (cmd === "target" || cmd === "compare") {
        let top = app.querySelector(".pick-list")?.scrollTop;
        cmd === "compare" && (tab = "market", view = blank()), view.uid = a, view.out = "", render();
        let list3 = app.querySelector(".pick-list");
        list3 && top != null && (list3.scrollTop = top);
        return;
      }
      if (cmd === "profile") {
        pick = +a, tab = "team", render(), window.scrollTo(0, 0);
        return;
      }
      if (cmd === "go") {
        tab = a, view = blank(), a === "mail" && s.inbox.some((m) => !m.read) && await commit((l) => l.inbox.forEach((m) => m.read = !0)), render(), window.scrollTo(0, 0);
        return;
      }
      if (cmd === "player") {
        pick = +a, render(), innerWidth < 851 && window.scrollTo(0, 0);
        return;
      }
      if (cmd === "play") {
        let w = currentWeek(s), f = mine(s, w);
        if (!f || waiting(s) || s.prepared !== w.kind + "-" + w.round) return;
        s = await beginFixture(slot, s), location.assign("./index.html?season=" + s.season + "&fixture=" + encodeURIComponent(f.id) + "&slot=" + slot + "&token=" + encodeURIComponent(s.matchToken));
        return;
      }
      if (cmd === "parallel") {
        await commit((l) => {
          l.world.parallel = !l.world.parallel;
        }), render();
        return;
      }
      if (cmd === "simulate") {
        await simulate();
        return;
      }
      if (cmd === "next") {
        if (!confirm("\u8463\u4E8B\u4F1A\u5C06\u81EA\u52A8\u534F\u5546\u7EED\u7EA6\uFF0C\u79BB\u961F\u7A7A\u7F3A\u901A\u8FC7\u9009\u79C0\u8865\u9F50\u3002\u672C\u5B63\u672A\u7528\u7684\u5A01\u671B\u70B9\u4E0D\u7ED3\u8F6C\u3002\u7EE7\u7EED\u5417\uFF1F")) return;
        view = blank(), s = await change2((l) => currentWeek(l) ? null : createSeason(l.club, seeded(l.world.seed + l.season * 7381), l), slot, s), tab = "home", render();
        return;
      }
      if (cmd === "suggest") {
        let lineup = suggestion(s, currentWeek(s));
        if (!lineup) throw Error("\u8BF7\u5148\u63A8\u8FDB\u5230\u4E0B\u4E00\u573A\u6BD4\u8D5B\u65E5\uFF0C\u8865\u8DB3\u53EF\u7528\u4EBA\u6570");
        if (!confirm("\u91C7\u7528\u52A9\u6559\u63A8\u8350\u7684\u9996\u53D1\uFF1F\u9635\u578B\u548C\u6218\u672F\u4FDD\u6301\u4E0D\u53D8\u3002")) return;
        await commit((l) => {
          l.plan.starters = lineup;
        }), render();
        return;
      }
      if (cmd === "swap") {
        let other = Number(document.querySelector("#swap").value);
        await commit((l) => {
          if (l.cover?.length || !exchange(l, l.club, pick, l.club, other)) throw Error("\u65E0\u6CD5\u4EA4\u6362\u8FD9\u4E24\u540D\u7403\u5458");
        }), pick = other, tell("\u540D\u5355\u5DF2\u66F4\u65B0"), render();
        return;
      }
      if (cmd === "answer") {
        view = blank(), window.scrollTo(0, 0), await commit((l) => {
          if (!answer(l, a, value)) throw Error("\u8BE5\u51B3\u5B9A\u5DF2\u5904\u7406");
        }), tab = "home";
        let done = s.inbox.find((m) => m.id === a);
        done?.resolution && tell(done.resolution);
      }
      if (cmd === "advance") {
        if (marketOpen(s) && !confirm("\u63A8\u8FDB\u65E5\u5386\u5C06\u5173\u95ED\u5F53\u524D\u8F6C\u4F1A\u7A97\u53E3\uFF0C\u7EE7\u7EED\u5417\uFF1F")) return;
        await commit((l) => advanceDate(l, table(l))), tab = waiting(s) ? "mail" : "home";
      }
      render();
    }
  });
});
window.addEventListener("storage", (e) => {
  !busy && s && e.key === "football-v66-" + slot && (s = read(slot), render());
});
try {
  let query = new URLSearchParams(location.search), n = slots.includes(+query.get("return")) ? +query.get("return") : active();
  (query.has("return") || query.has("career")) && read(n) ? load(n) : render();
} catch (e) {
  s = null;
  try {
    render(), tell(e.message, !0);
  } catch {
    app.textContent = "\u65E0\u6CD5\u8BBF\u95EE\u672C\u673A\u5B58\u6863\u3002\u8BF7\u5141\u8BB8\u6D4F\u89C8\u5668\u5B58\u50A8\u540E\u91CD\u65B0\u6253\u5F00\u3002";
  }
}
