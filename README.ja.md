# Garmin Running Data Normalizer — 日本語案内

このファイルは、初めて利用する方向けの短い日本語入口です。仕様や契約の
正本は、英語の [`README.md`](README.md) とリンク先のProduct文書です。

現行の安定版は **v2.3.0** です。[GitHub Release](https://github.com/tsubotti63/garmin-running-data-normalizer/releases/latest)と
[Production PyPI](https://pypi.org/project/garmin-running-data-normalizer/)で公開済みです。
Versionや変更履歴の正本は英語のREADMEとRelease Notesを確認してください。
v2.0.0 から、ローカルの GUI を `garmin-running-data-normalizer gui` で開けます。
入れ方は、[GUI の手引き](docs/gui_guide.ja.md)の「用意するもの」にあります。
v2.0.1〜v2.2.1 で足したことと直したことは、[CHANGELOG](CHANGELOG.md) と、英語の README の各バージョンの節にあります。
v2.3.0 は、見るページに、1 回のランのラップ（FIT に記録された区間の種類つき）・靴ごとの疾走区間・
大会の日でくらべるの日ごと（2・4 週前からも）・年ごとの「最大」の印・PNG の画像（投稿の大きさ）・
区切りの値に入らなかった記録の数とわけ・前回の出力から変わった記録を足したバージョンです。
ラップを開くときと、靴の疾走区間を数えるときだけ、保管場所の FIT ファイルを読みます。
狭い窓で段の上の窓が切れること、段の注が自分のボタンを覆うこと、グラフが次の段の見出しにかかることなども直しました。
ピッチは 1 分の歩数で見せます。同じ入力・タイムゾーン・オプションなら、正規化・出力・保管場所は
v2.2.1 と同じですが、v2.2.1 の出力は開きません（新しいフォルダーに正規化し直してください）。
試しのバージョン **v2.4.0rc2** は TestPyPI 向けです。ふつうは、上の安定版を入れてください。同じ入力・タイムゾーン・オプションなら、正規化・出力・保管場所は、睡眠の行に足す睡眠の必要量のほかは v2.3.0 と同じです。

## GUI で使う

1. Garmin にエクスポートをリクエストし、ダウンロードできるようになったら、ZIP を
   ダウンロードします（[GUI の手引き](docs/gui_guide.ja.md#用意するもの)の「用意するもの」）。
2. [GUI の手引き](docs/gui_guide.ja.md)の「用意するもの」にある 1 行を、ターミナルに
   貼って動かします（1 回だけ）。このアプリが入り、GUI を開くアイコンができて、
   ブラウザーで GUI が開きます。
3. Garmin からダウンロードしたエクスポートの ZIP を選び、画面の 4 つの箱で
   正規化します。
4. 「この出力を見る」を押すと、見るページに、出力の数字がグラフで出ます。

2 回目からや、新しいバージョンにしたあとの手順は、手引きの
[全体の流れ](docs/gui_guide.ja.md#全体の流れ)と[場面ごとの使い方](docs/gui_guide.ja.md#場面ごとの使い方)に
あります。

![見るページ。距離・安静時心拍数・VO2 Max の段と全体図、項目の棚の上のレイアウトの札（見本のために作ったデータ）](docs/assets/gui-guide/view-page.ja.png)

## 何をするOSSか

Garmin Account Exportをローカルで読み取り、再利用しやすい正規化データと
分析用のコンテキストを生成するPython CLIと、v2.0.0 から加わったローカルの GUI です。Exportや生成結果を、この
プロダクトが外部サービスへ自動送信することはありません。

## 何が得られるか

- 正規化データ
- QA、監査、来歴のエビデンス
- 同じ対応入力から再現可能な決定的出力
- 推測ではなく、明示された関係性の境界
- 人とAIの双方が読める分析ハンドオフ

対応データセット、粒度、安定キーの現在値は
[Supported Datasets](docs/supported_datasets.md)、出力の正規契約は
[Run-All Output Contract](docs/output_contract.md)を参照してください。

## 実データなしで試す

Garminアカウントを使わず、リポジトリ内のSynthetic fixtureだけで実行できます。
[Product Quick Start](docs/product_quick_start.md)の手順から始めてください。
生成結果のイメージは英語READMEの[See the result](README.md#see-the-result)で
確認できます。表示される画像と例はすべてSynthetic / fictional dataです。

Synthetic Quick Startを完了できた場合は、個人Garminデータを含めずに
[Synthetic Validation Report](https://github.com/tsubotti63/garmin-running-data-normalizer/issues/new?template=synthetic_validation_report.yml)
から結果を共有できます。

## Garmin Exportから始める

実際のExportを使う場合は、先にSynthetic workflowで導入を確認し、その後
[Getting Started from Garmin Export](docs/getting_started_from_garmin_export.md)
へ進んでください。入力と出力はローカルに置き、出力先には新しいディレクトリを
指定します。v2.0.0 からは、ダウンロードした ZIP のままでも入力にでき、出力を
作るフォルダーは先に作っておく必要があります。画面で使うときは
[GUI の手引き](docs/gui_guide.ja.md)を見てください。

## Privacy

実データのExportと完全なRun-All出力は個人データです。GitHub、Issue、PR、
外部AIサービスへそのまま添付しないでください。詳細は
[Security and Privacy Boundary](docs/security_and_privacy_boundary.md)を確認して
ください。

## Known Limitations

未対応入力、FITの境界、Snapshot、日次指標、外部連携などの制約は
[Known Limitations](docs/known_limitations.md)に集約しています。欠損はゼロでは
なく、未解決の関係性を推測で補うこともしません。

## 試しのバージョンを試すとき

試しのバージョン v2.4.0rc2 は、TestPyPI に公開したあとに入れられます。その 1 行
（Mac と Windows PowerShell）は、英語の README の [Install](README.md#install) にあります。

- この環境からアイコンも作らないでください。
- 2 つのバージョンは、設定のファイルを 1 つ使います（[2 回目からの起動](docs/gui_guide.ja.md#2-回目からの起動)にある `gui-settings.json`）。形は同じです。v2.3.0 は、v2.4.0rc2 が覚えた言語と項目「睡眠の必要量」を使わず、設定を保存すると消します。
- v2.4.0rc2 は v2.3.0 の出力を開きません。新しいフォルダーに正規化し直します。
- どちらの「覚えた設定を消す…」も設定と印を消し、保管場所と出力は消しません。
- v2.3.0 の設定を残したいときは、試す前にそのファイルの写しを取り、2 つの GUI を止めてから戻してください。2 つの GUI を同時に開かないでください。印も残すなら `gui-marks.json` の写しも取ってください。

## Zenn記事

- [フルマラソンランナーが作った、Garmin ExportをAI分析へつなぐ正規化OSS](https://zenn.dev/tsubotti63/articles/garmin-running-data-normalizer-summary)
- [Garminの日次データを1行にまとめると何が消える？——v1.3で複数観測を残した理由](https://zenn.dev/tsubotti63/articles/garmin-v1-3-source-backed-observation-contract)
- バージョンごとの記事（新しい順）：[v2.3.0](https://zenn.dev/tsubotti63/articles/garmin-running-data-normalizer-v2-3)・[v2.2.0](https://zenn.dev/tsubotti63/articles/garmin-running-data-normalizer-v2-2)・[v2.1.0](https://zenn.dev/tsubotti63/articles/garmin-running-data-normalizer-view-page-v2-1)・[v2.0.0](https://zenn.dev/tsubotti63/articles/garmin-running-data-normalizer-gui-v2)・[v1.7.0](https://zenn.dev/tsubotti63/articles/garmin-fit-running-dynamics-v1-7)・[v1.6.0](https://zenn.dev/tsubotti63/articles/garmin-timezone-option-v1-6)・[v1.4.1 と v1.5.0](https://zenn.dev/tsubotti63/articles/garmin-fit-sport-names-v1-5)
- 作った理由・設計・AI との開発の記事も、[Zenn の記事の一覧](https://zenn.dev/tsubotti63)から開けます。

## 英語の契約文書が正本です

この日本語案内は概要であり、Version、データセット一覧、CLI契約、出力契約を
複製管理しません。判断に差がある場合は、英語の [`README.md`](README.md)、
[Product documentation index](docs/README.md)、各Schema、テスト、実行時Manifestを
正本として扱ってください。
