import { ProjectFile } from '../types';

// ==================== FLUTTER GENERATORS ====================

export function generateFlutterApp(name: string, _description: string, _features: string[]): ProjectFile[] {
  return [
    {
      path: 'pubspec.yaml',
      language: 'yaml',
      content: `name: ${name}
description: A Flutter application
publish_to: 'none'
version: 1.0.0+1

environment:
  sdk: '>=3.0.0 <4.0.0'

dependencies:
  flutter:
    sdk: flutter
  cupertino_icons: ^1.0.6
  provider: ^6.1.1
  http: ^1.1.0

dev_dependencies:
  flutter_test:
    sdk: flutter
  flutter_lints: ^3.0.1

flutter:
  uses-material-design: true`,
    },
    {
      path: 'lib/main.dart',
      language: 'dart',
      content: `import 'package:flutter/material.dart';

void main() {
  runApp(const MyApp());
}

class MyApp extends StatelessWidget {
  const MyApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: '${name}',
      theme: ThemeData(
        colorScheme: ColorScheme.fromSeed(seedColor: Colors.deepPurple),
        useMaterial3: true,
      ),
      home: const HomePage(),
    );
  }
}

class HomePage extends StatefulWidget {
  const HomePage({super.key});

  @override
  State<HomePage> createState() => _HomePageState();
}

class _HomePageState extends State<HomePage> {
  int _counter = 0;

  void _incrementCounter() {
    setState(() {
      _counter++;
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        backgroundColor: Theme.of(context).colorScheme.inversePrimary,
        title: const Text('${name}'),
      ),
      body: Center(
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: <Widget>[
            const Text('You have pushed the button this many times:'),
            Text(
              '$_counter',
              style: Theme.of(context).textTheme.headlineMedium,
            ),
          ],
        ),
      ),
      floatingActionButton: FloatingActionButton(
        onPressed: _incrementCounter,
        tooltip: 'Increment',
        child: const Icon(Icons.add),
      ),
    );
  }
}`,
    },
    {
      path: 'README.md',
      language: 'markdown',
      content: `# ${name}

A Flutter application.

## Getting Started

\`\`\`bash
flutter pub get
flutter run
\`\`\`

## Project Structure

\`\`\`
lib/
├── main.dart          # App entry point
├── models/            # Data models
├── screens/           # Screen widgets
├── widgets/           # Reusable widgets
└── services/          # API services
\`\`\`
`,
    },
    {
      path: '.gitignore',
      language: 'text',
      content: `*.dart.pub
.dart_tool/
build/
*.lock
*.log
.env`,
    },
  ];
}

export function generateFlutterEcommerce(name: string, _description: string, _features: string[]): ProjectFile[] {
  return [
    {
      path: 'pubspec.yaml',
      language: 'yaml',
      content: `name: ${name}
description: Flutter E-commerce App
publish_to: 'none'
version: 1.0.0+1

environment:
  sdk: '>=3.0.0 <4.0.0'

dependencies:
  flutter:
    sdk: flutter
  cupertino_icons: ^1.0.6
  provider: ^6.1.1
  http: ^1.1.0
  cached_network_image: ^3.3.0
  shared_preferences: ^2.2.2

dev_dependencies:
  flutter_test:
    sdk: flutter
  flutter_lints: ^3.0.1

flutter:
  uses-material-design: true`,
    },
    {
      path: 'lib/main.dart',
      language: 'dart',
      content: `import 'package:flutter/material.dart';

void main() {
  runApp(const MyApp());
}

class MyApp extends StatelessWidget {
  const MyApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: '${name}',
      theme: ThemeData(
        colorScheme: ColorScheme.fromSeed(seedColor: Colors.orange),
        useMaterial3: true,
      ),
      home: const HomePage(),
    );
  }
}

class HomePage extends StatelessWidget {
  const HomePage({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('🛒 ${name}'),
        actions: [
          IconButton(icon: const Icon(Icons.shopping_cart), onPressed: () {}),
        ],
      ),
      body: GridView.builder(
        padding: const EdgeInsets.all(16),
        gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
          crossAxisCount: 2,
          childAspectRatio: 0.75,
          crossAxisSpacing: 16,
          mainAxisSpacing: 16,
        ),
        itemCount: 8,
        itemBuilder: (context, idx) => ProductCard(index: idx),
      ),
      bottomNavigationBar: BottomNavigationBar(
        items: const [
          BottomNavigationBarItem(icon: Icon(Icons.home), label: 'Home'),
          BottomNavigationBarItem(icon: Icon(Icons.search), label: 'Search'),
          BottomNavigationBarItem(icon: Icon(Icons.person), label: 'Profile'),
        ],
      ),
    );
  }
}

class ProductCard extends StatelessWidget {
  final int index;
  const ProductCard({super.key, required this.index});

  @override
  Widget build(BuildContext context) {
    return Card(
      clipBehavior: Clip.antiAlias,
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Expanded(
            child: Container(color: Colors.grey[300], child: const Icon(Icons.image, size: 48)),
          ),
          Padding(
            padding: const EdgeInsets.all(8),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text('Product \$\{idx + 1\}', style: Theme.of(context).textTheme.titleSmall),
                const SizedBox(height: 4),
                Text('\$\$\{(idx + 1) * 10\}.99', style: const TextStyle(color: Colors.orange, fontWeight: FontWeight.bold)),
              ],
            ),
          ),
        ],
      ),
    );
  }
}`,
    },
    {
      path: 'README.md',
      language: 'markdown',
      content: `# ${name}

Flutter E-commerce Application

## Features

- 🛒 Product catalog
- 🛍️ Shopping cart
- 💳 Payment ready
- 👤 User profile

## Setup

\`\`\`bash
flutter pub get
flutter run
\`\`\`
`,
    },
  ];
}

export function generateFlutterChat(name: string, _description: string, _features: string[]): ProjectFile[] {
  return [
    {
      path: 'pubspec.yaml',
      language: 'yaml',
      content: `name: ${name}
description: Flutter Chat Application
publish_to: 'none'
version: 1.0.0+1

environment:
  sdk: '>=3.0.0 <4.0.0'

dependencies:
  flutter:
    sdk: flutter
  cupertino_icons: ^1.0.6
  provider: ^6.1.1
  firebase_core: ^2.24.0
  cloud_firestore: ^4.14.0

dev_dependencies:
  flutter_test:
    sdk: flutter
  flutter_lints: ^3.0.1

flutter:
  uses-material-design: true`,
    },
    {
      path: 'lib/main.dart',
      language: 'dart',
      content: `import 'package:flutter/material.dart';

void main() {
  runApp(const MyApp());
}

class MyApp extends StatelessWidget {
  const MyApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: '${name}',
      theme: ThemeData(colorScheme: ColorScheme.fromSeed(seedColor: Colors.blue), useMaterial3: true),
      home: const ChatListScreen(),
    );
  }
}

class ChatListScreen extends StatelessWidget {
  const ChatListScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('💬 ${name}'), actions: [IconButton(icon: const Icon(Icons.add), onPressed: () {})]),
      body: ListView.builder(
        itemCount: 5,
        itemBuilder: (context, index) => ListTile(
          leading: CircleAvatar(child: Text('U\$\{idx + 1\}')),
          title: Text('User \$\{idx + 1\}'),
          subtitle: const Text('Hey! How are you?'),
          trailing: const Text('10:30 AM'),
          onTap: () => Navigator.push(context, MaterialPageRoute(builder: (_) => const ChatScreen())),
        ),
      ),
    );
  }
}

class ChatScreen extends StatefulWidget {
  const ChatScreen({super.key});

  @override
  State<ChatScreen> createState() => _ChatScreenState();
}

class _ChatScreenState extends State<ChatScreen> {
  final _controller = TextEditingController();
  final List<Map<String, String>> _messages = [
    {'sender': 'them', 'text': 'Hey! How are you?'},
    {'sender': 'me', 'text': 'I am good, thanks!'},
  ];

  void _sendMessage() {
    if (_controller.text.isNotEmpty) {
      setState(() {
        _messages.add({'sender': 'me', 'text': _controller.text});
      });
      _controller.clear();
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Chat')),
      body: Column(
        children: [
          Expanded(
            child: ListView.builder(
              itemCount: _messages.length,
              itemBuilder: (context, index) {
                final msg = _messages[index];
                final isMe = msg['sender'] == 'me';
                return Align(
                  alignment: isMe ? Alignment.centerRight : Alignment.centerLeft,
                  child: Container(
                    margin: const EdgeInsets.all(8),
                    padding: const EdgeInsets.all(12),
                    decoration: BoxDecoration(
                      color: isMe ? Colors.blue : Colors.grey[300],
                      borderRadius: BorderRadius.circular(16),
                    ),
                    child: Text(msg['text']!, style: TextStyle(color: isMe ? Colors.white : Colors.black)),
                  ),
                );
              },
            ),
          ),
          Padding(
            padding: const EdgeInsets.all(8),
            child: Row(
              children: [
                Expanded(child: TextField(controller: _controller, decoration: const InputDecoration(hintText: 'Type a message...', border: OutlineInputBorder()))),
                IconButton(icon: const Icon(Icons.send), onPressed: _sendMessage),
              ],
            ),
          ),
        ],
      ),
    );
  }
}`,
    },
    {
      path: 'README.md',
      language: 'markdown',
      content: `# ${name}

Flutter Chat Application

## Features

- 💬 Real-time messaging
- 👥 Chat conversations
- 🔥 Firebase ready

## Setup

\`\`\`bash
flutter pub get
flutter run
\`\`\`
`,
    },
  ];
}

// ==================== KOTLIN/ANDROID GENERATORS ====================

export function generateKotlinAndroid(name: string, _description: string, _features: string[]): ProjectFile[] {
  const safeName = name.replace(/-/g, '');
  return [
    {
      path: 'app/build.gradle.kts',
      language: 'kotlin',
      content: `plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
}

android {
    namespace = "com.example.${safeName}"
    compileSdk = 34

    defaultConfig {
        applicationId = "com.example.${safeName}"
        minSdk = 24
        targetSdk = 34
        versionCode = 1
        versionName = "1.0"
    }

    buildTypes {
        release {
            isMinifyEnabled = false
        }
    }
    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_1_8
        targetCompatibility = JavaVersion.VERSION_1_8
    }
    kotlinOptions {
        jvmTarget = "1.8"
    }
}

dependencies {
    implementation("androidx.core:core-ktx:1.12.0")
    implementation("androidx.appcompat:appcompat:1.6.1")
    implementation("com.google.android.material:material:1.11.0")
}`,
    },
    {
      path: 'app/src/main/java/com/example/app/MainActivity.kt',
      language: 'kotlin',
      content: `package com.example.${safeName}

import android.os.Bundle
import androidx.appcompat.app.AppCompatActivity

class MainActivity : AppCompatActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_main)
    }
}`,
    },
    {
      path: 'app/src/main/res/layout/activity_main.xml',
      language: 'xml',
      content: `<?xml version="1.0" encoding="utf-8"?>
<androidx.constraintlayout.widget.ConstraintLayout 
    xmlns:android="http://schemas.android.com/apk/res/android"
    android:layout_width="match_parent"
    android:layout_height="match_parent">

    <TextView
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:text="Hello ${name}!"
        android:layout_margin="16dp"/>

</androidx.constraintlayout.widget.ConstraintLayout>`,
    },
    {
      path: 'README.md',
      language: 'markdown',
      content: `# ${name}

Android Application built with Kotlin

## Requirements

- Android Studio Hedgehog or newer
- JDK 17+
- Android SDK 34

## Setup

1. Open the project in Android Studio
2. Sync Gradle files
3. Run on emulator or device
`,
    },
  ];
}

export function generateKotlinRoom(name: string, _description: string, _features: string[]): ProjectFile[] {
  const safeName = name.replace(/-/g, '');
  return [
    {
      path: 'app/build.gradle.kts',
      language: 'kotlin',
      content: `plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
    id("com.google.devtools.ksp") version "1.9.20-1.0.14"
}

android {
    namespace = "com.example.${safeName}"
    compileSdk = 34
    defaultConfig {
        applicationId = "com.example.${safeName}"
        minSdk = 24
        targetSdk = 34
        versionCode = 1
        versionName = "1.0"
    }
}

dependencies {
    implementation("androidx.room:room-runtime:2.6.1")
    implementation("androidx.room:room-ktx:2.6.1")
    ksp("androidx.room:room-compiler:2.6.1")
}`,
    },
    {
      path: 'app/src/main/java/com/example/app/data/User.kt',
      language: 'kotlin',
      content: `package com.example.${safeName}.data

import androidx.room.Entity
import androidx.room.PrimaryKey

@Entity(tableName = "users")
data class User(
    @PrimaryKey(autoGenerate = true) val id: Int = 0,
    val name: String,
    val email: String
)`,
    },
    {
      path: 'app/src/main/java/com/example/app/data/UserDao.kt',
      language: 'kotlin',
      content: `package com.example.${safeName}.data

import androidx.room.*

@Dao
interface UserDao {
    @Query("SELECT * FROM users")
    suspend fun getAll(): List<User>

    @Insert
    suspend fun insert(user: User)

    @Delete
    suspend fun delete(user: User)
}`,
    },
    {
      path: 'README.md',
      language: 'markdown',
      content: `# ${name}

Android App with Room Database

## Features

- 📱 Room persistence library
- 🔀 Coroutines for async operations
`,
    },
  ];
}

// ==================== SWIFT/iOS GENERATOR ====================

export function generateSwiftIOS(name: string, _description: string, _features: string[]): ProjectFile[] {
  const safeName = name.replace(/-/g, '').replace(/\b\w/g, l => l.toUpperCase());
  return [
    {
      path: `${name}/ContentView.swift`,
      language: 'swift',
      content: `import SwiftUI

struct ContentView: View {
    @State private var count = 0
    
    var body: some View {
        VStack {
            Image(systemName: "star.fill")
                .imageScale(.large)
                .foregroundStyle(.tint)
            Text("Hello, ${name}!")
            Text("Count: \\(count)")
                .font(.title)
            Button("Increment") {
                count += 1
            }
            .buttonStyle(.borderedProminent)
        }
        .padding()
    }
}`,
    },
    {
      path: `${name}/${safeName}App.swift`,
      language: 'swift',
      content: `import SwiftUI

@main
struct ${safeName}App: App {
    var body: some Scene {
        WindowGroup {
            ContentView()
        }
    }
}`,
    },
    {
      path: 'README.md',
      language: 'markdown',
      content: `# ${name}

iOS Application built with SwiftUI

## Requirements

- Xcode 15+
- iOS 17+

## Setup

1. Open the project in Xcode
2. Select your development team
3. Run on simulator or device
`,
    },
  ];
}

// ==================== REACT NATIVE GENERATOR ====================

export function generateReactNative(name: string, _description: string, _features: string[]): ProjectFile[] {
  return [
    {
      path: 'package.json',
      language: 'json',
      content: `{
  "name": "${name}",
  "version": "1.0.0",
  "main": "index.js",
  "scripts": {
    "android": "react-native run-android",
    "ios": "react-native run-ios",
    "start": "react-native start"
  },
  "dependencies": {
    "react": "18.2.0",
    "react-native": "0.73.2"
  }
}`,
    },
    {
      path: 'App.tsx',
      language: 'typescript',
      content: `import React, { useState } from 'react';
import { SafeAreaView, StyleSheet, Text, View, TouchableOpacity } from 'react-native';

function App(): React.JSX.Element {
  const [count, setCount] = useState(0);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>${name}</Text>
        <Text style={styles.counter}>Count: {count}</Text>
        <TouchableOpacity style={styles.button} onPress={() => setCount(count + 1)}>
          <Text style={styles.buttonText}>Increment</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  content: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 20 },
  counter: { fontSize: 24, marginBottom: 30 },
  button: { backgroundColor: '#007AFF', paddingHorizontal: 30, paddingVertical: 15, borderRadius: 10 },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});

export default App;`,
    },
    {
      path: 'README.md',
      language: 'markdown',
      content: `# ${name}

React Native Application

## Setup

\`\`\`bash
npm install
npm run android  # or npm run ios
\`\`\`
`,
    },
  ];
}

// ==================== BACKEND GENERATORS ====================

export function generateFastAPI(name: string, _description: string, _features: string[]): ProjectFile[] {
  return [
    {
      path: 'main.py',
      language: 'python',
      content: `from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI(title="${name}")

class Item(BaseModel):
    name: str
    price: float

@app.get("/")
async def root():
    return {"message": "Welcome to ${name}"}

@app.get("/items")
async def get_items():
    return [{"id": i, "name": f"Item {i}"} for i in range(5)]

@app.post("/items")
async def create_item(item: Item):
    return {"id": 1, **item.dict()}`,
    },
    {
      path: 'requirements.txt',
      language: 'text',
      content: `fastapi==0.109.0
uvicorn[standard]==0.27.0
pydantic==2.5.3`,
    },
    {
      path: 'README.md',
      language: 'markdown',
      content: `# ${name}

FastAPI Backend Application

## Setup

\`\`\`bash
pip install -r requirements.txt
uvicorn main:app --reload
\`\`\`

## API Docs

Visit http://localhost:8000/docs for Swagger UI
`,
    },
  ];
}

export function generateFlask(name: string, _description: string, _features: string[]): ProjectFile[] {
  return [
    {
      path: 'app.py',
      language: 'python',
      content: `from flask import Flask, jsonify, request

app = Flask(__name__)

@app.route('/')
def home():
    return jsonify({"message": "Welcome to ${name}"})

@app.route('/api/items', methods=['GET'])
def get_items():
    return jsonify([{"id": i, "name": f"Item {i}"} for i in range(5)])

@app.route('/api/items', methods=['POST'])
def create_item():
    data = request.json
    return jsonify({"id": 1, **data}), 201

if __name__ == '__main__':
    app.run(debug=True)`,
    },
    {
      path: 'requirements.txt',
      language: 'text',
      content: `flask==3.0.0
flask-cors==4.0.0`,
    },
    {
      path: 'README.md',
      language: 'markdown',
      content: `# ${name}

Flask Backend Application

## Setup

\`\`\`bash
pip install -r requirements.txt
python app.py
\`\`\`
`,
    },
  ];
}

export function generateDjango(name: string, _description: string, _features: string[]): ProjectFile[] {
  const safeName = name.replace(/-/g, '_');
  return [
    {
      path: 'manage.py',
      language: 'python',
      content: `#!/usr/bin/env python
import os
import sys

def main():
    os.environ.setdefault('DJANGO_SETTINGS_MODULE', '${safeName}.settings')
    try:
        from django.core.management import execute_from_command_line
    except ImportError as exc:
        raise ImportError("Couldn't import Django.") from exc
    execute_from_command_line(sys.argv)

if __name__ == '__main__':
    main()`,
    },
    {
      path: 'requirements.txt',
      language: 'text',
      content: `django==5.0.1
djangorestframework==3.14.0`,
    },
    {
      path: 'README.md',
      language: 'markdown',
      content: `# ${name}

Django Backend Application

## Setup

\`\`\`bash
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
\`\`\`
`,
    },
  ];
}

export function generateSpringBoot(name: string, _description: string, _features: string[]): ProjectFile[] {
  const safeName = name.replace(/-/g, '');
  return [
    {
      path: 'pom.xml',
      language: 'xml',
      content: `<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0">
    <modelVersion>4.0.0</modelVersion>
    <groupId>com.example</groupId>
    <artifactId>${safeName}</artifactId>
    <version>1.0.0</version>
    <parent>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-parent</artifactId>
        <version>3.2.1</version>
    </parent>
    <dependencies>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-web</artifactId>
        </dependency>
    </dependencies>
</project>`,
    },
    {
      path: `src/main/java/com/example/${safeName}/${safeName}Application.java`,
      language: 'java',
      content: `package com.example.${safeName};

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class ${safeName}Application {
    public static void main(String[] args) {
        SpringApplication.run(${safeName}Application.class, args);
    }
}`,
    },
    {
      path: 'README.md',
      language: 'markdown',
      content: `# ${name}

Spring Boot Application

## Requirements

- Java 17+
- Maven 3.8+

## Setup

\`\`\`bash
mvn spring-boot:run
\`\`\`
`,
    },
  ];
}

export function generateNestJS(name: string, _description: string, _features: string[]): ProjectFile[] {
  return [
    {
      path: 'package.json',
      language: 'json',
      content: `{
  "name": "${name}",
  "version": "1.0.0",
  "scripts": {
    "start": "nest start",
    "start:dev": "nest start --watch",
    "build": "nest build"
  },
  "dependencies": {
    "@nestjs/common": "^10.3.0",
    "@nestjs/core": "^10.3.0",
    "@nestjs/platform-express": "^10.3.0",
    "reflect-metadata": "^0.1.14",
    "rxjs": "^7.8.1"
  },
  "devDependencies": {
    "@nestjs/cli": "^10.3.0",
    "@types/node": "^20.10.6",
    "typescript": "^5.3.3"
  }
}`,
    },
    {
      path: 'src/main.ts',
      language: 'typescript',
      content: `import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await app.listen(3000);
  console.log('Application is running on: http://localhost:3000');
}
bootstrap();`,
    },
    {
      path: 'src/app.module.ts',
      language: 'typescript',
      content: `import { Module } from '@nestjs/common';

@Module({
  imports: [],
  controllers: [],
  providers: [],
})
export class AppModule {}`,
    },
    {
      path: 'README.md',
      language: 'markdown',
      content: `# ${name}

NestJS Backend Application

## Setup

\`\`\`bash
npm install
npm run start:dev
\`\`\`
`,
    },
  ];
}

export function generateGoAPI(name: string, _description: string, _features: string[]): ProjectFile[] {
  return [
    {
      path: 'main.go',
      language: 'go',
      content: `package main

import (
    "encoding/json"
    "net/http"
)

type Item struct {
    ID   int    \`json:"id"\`
    Name string \`json:"name"\`
}

func main() {
    http.HandleFunc("/", func(w http.ResponseWriter, r *http.Request) {
        json.NewEncoder(w).Encode(map[string]string{"message": "Welcome to ${name}"})
    })

    http.HandleFunc("/api/items", func(w http.ResponseWriter, r *http.Request) {
        items := []Item{{1, "Item 1"}, {2, "Item 2"}}
        json.NewEncoder(w).Encode(items)
    })

    http.ListenAndServe(":8080", nil)
}`,
    },
    {
      path: 'go.mod',
      language: 'go',
      content: `module ${name}

go 1.21`,
    },
    {
      path: 'README.md',
      language: 'markdown',
      content: `# ${name}

Go API Application

## Setup

\`\`\`bash
go mod tidy
go run main.go
\`\`\`
`,
    },
  ];
}

export function generateRustAPI(name: string, _description: string, _features: string[]): ProjectFile[] {
  return [
    {
      path: 'Cargo.toml',
      language: 'toml',
      content: `[package]
name = "${name.replace(/-/g, '_')}"
version = "0.1.0"
edition = "2021"

[dependencies]
actix-web = "4"
serde = { version = "1", features = ["derive"] }
serde_json = "1"`,
    },
    {
      path: 'src/main.rs',
      language: 'rust',
      content: `use actix_web::{web, App, HttpServer, HttpResponse, Responder};
use serde::Serialize;

#[derive(Serialize)]
struct Message {
    message: String,
}

async fn index() -> impl Responder {
    HttpResponse::Ok().json(Message {
        message: "Welcome to ${name}".to_string(),
    })
}

#[actix_web::main]
async fn main() -> std::io::Result<()> {
    HttpServer::new(|| {
        App::new()
            .route("/", web::get().to(index))
    })
    .bind("127.0.0.1:8080")?
    .run()
    .await
}`,
    },
    {
      path: 'README.md',
      language: 'markdown',
      content: `# ${name}

Rust API with Actix Web

## Requirements

- Rust 1.75+

## Setup

\`\`\`bash
cargo run
\`\`\`
`,
    },
  ];
}

// ==================== PYTHON GENERATORS ====================

export function generatePythonData(name: string, _description: string, _features: string[]): ProjectFile[] {
  return [
    {
      path: 'main.py',
      language: 'python',
      content: `import pandas as pd
import numpy as np
import matplotlib.pyplot as plt

def analyze_data():
    # Sample data
    data = {
        'name': ['A', 'B', 'C', 'D'],
        'value': [10, 20, 15, 25]
    }
    df = pd.DataFrame(data)
    
    print("Data Analysis for ${name}")
    print(df.describe())
    
    # Visualization
    plt.bar(df['name'], df['value'])
    plt.title('${name} Analysis')
    plt.savefig('output.png')
    print("Chart saved to output.png")

if __name__ == '__main__':
    analyze_data()`,
    },
    {
      path: 'requirements.txt',
      language: 'text',
      content: `pandas==2.1.4
numpy==1.26.3
matplotlib==3.8.2`,
    },
    {
      path: 'README.md',
      language: 'markdown',
      content: `# ${name}

Python Data Analysis Project

## Setup

\`\`\`bash
pip install -r requirements.txt
python main.py
\`\`\`
`,
    },
  ];
}

export function generatePythonTelegramBot(name: string, _description: string, _features: string[]): ProjectFile[] {
  return [
    {
      path: 'bot.py',
      language: 'python',
      content: `import os
from telegram import Update
from telegram.ext import Application, CommandHandler, MessageHandler, filters, ContextTypes

TOKEN = os.getenv('TELEGRAM_TOKEN', 'your-token-here')

async def start(update: Update, context: ContextTypes.DEFAULT_TYPE):
    await update.message.reply_text('Welcome to ${name}! Use /help for commands.')

async def help_command(update: Update, context: ContextTypes.DEFAULT_TYPE):
    await update.message.reply_text('Available commands:\\n/help - Show this help\\n/echo <text> - Echo your message')

async def echo(update: Update, context: ContextTypes.DEFAULT_TYPE):
    await update.message.reply_text(f'You said: {update.message.text}')

def main():
    app = Application.builder().token(TOKEN).build()
    app.add_handler(CommandHandler("start", start))
    app.add_handler(CommandHandler("help", help_command))
    app.add_handler(MessageHandler(filters.TEXT & ~filters.COMMAND, echo))
    app.run_polling()

if __name__ == '__main__':
    main()`,
    },
    {
      path: 'requirements.txt',
      language: 'text',
      content: `python-telegram-bot==20.7`,
    },
    {
      path: 'README.md',
      language: 'markdown',
      content: `# ${name}

Telegram Bot

## Setup

1. Get a bot token from @BotFather
2. Set TELEGRAM_TOKEN environment variable
3. Run:

\`\`\`bash
pip install -r requirements.txt
python bot.py
\`\`\`
`,
    },
  ];
}

// ==================== OTHER GENERATORS ====================

export function generateTelegramBot(name: string, _description: string, _features: string[]): ProjectFile[] {
  return [
    {
      path: 'package.json',
      language: 'json',
      content: `{
  "name": "${name}",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "start": "node bot.js",
    "dev": "nodemon bot.js"
  },
  "dependencies": {
    "node-telegram-bot-api": "^0.64.0",
    "dotenv": "^16.3.1"
  }
}`,
    },
    {
      path: 'bot.js',
      language: 'javascript',
      content: `import TelegramBot from 'node-telegram-bot-api';
import dotenv from 'dotenv';

dotenv.config();

const TOKEN = process.env.TELEGRAM_TOKEN;
const bot = new TelegramBot(TOKEN, { polling: true });

bot.onText(/\\/start/, (msg) => {
  bot.sendMessage(msg.chat.id, 'Welcome to ${name}!');
});

bot.onText(/\\/help/, (msg) => {
  bot.sendMessage(msg.chat.id, 'Available commands:\\n/start - Start the bot\\n/help - Show help');
});

console.log('Bot is running...');`,
    },
    {
      path: '.env.example',
      language: 'bash',
      content: `TELEGRAM_TOKEN=your-bot-token-here`,
    },
    {
      path: 'README.md',
      language: 'markdown',
      content: `# ${name}

Telegram Bot with Node.js

## Setup

1. Get token from @BotFather
2. Copy .env.example to .env
3. Add your token
4. Run:

\`\`\`bash
npm install
npm start
\`\`\`
`,
    },
  ];
}

export function generateDocker(name: string, _description: string, _features: string[]): ProjectFile[] {
  return [
    {
      path: 'Dockerfile',
      language: 'dockerfile',
      content: `FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .

EXPOSE 3000

CMD ["node", "index.js"]`,
    },
    {
      path: 'docker-compose.yml',
      language: 'yaml',
      content: `version: '3.8'

services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
    volumes:
      - .:/app
      - /app/node_modules`,
    },
    {
      path: '.dockerignore',
      language: 'text',
      content: `node_modules
npm-debug.log
.git
.env`,
    },
    {
      path: 'README.md',
      language: 'markdown',
      content: `# ${name}

Docker Configuration

## Usage

\`\`\`bash
# Build and run
docker-compose up --build

# Run in background
docker-compose up -d

# Stop
docker-compose down
\`\`\`
`,
    },
  ];
}

export function generateMicroservice(name: string, _description: string, _features: string[]): ProjectFile[] {
  return [
    {
      path: 'package.json',
      language: 'json',
      content: `{
  "name": "${name}",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "start": "node index.js",
    "dev": "nodemon index.js"
  },
  "dependencies": {
    "express": "^4.18.2",
    "cors": "^2.8.5"
  }
}`,
    },
    {
      path: 'index.js',
      language: 'javascript',
      content: `import express from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'healthy', service: '${name}' });
});

app.get('/api/v1/data', (req, res) => {
  res.json({ message: 'Data from ${name}' });
});

app.listen(port, () => {
  console.log(\`🚀 ${name} running on port \${port}\`);
});`,
    },
    {
      path: 'Dockerfile',
      language: 'dockerfile',
      content: `FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
EXPOSE 3000
CMD ["node", "index.js"]`,
    },
    {
      path: 'README.md',
      language: 'markdown',
      content: `# ${name}

Microservice Application

## Features

- RESTful API
- Health check endpoint
- Docker ready
- CORS enabled

## Setup

\`\`\`bash
npm install
npm run dev
\`\`\`

## API Endpoints

- GET /health - Health check
- GET /api/v1/data - Sample data endpoint
`,
    },
  ];
}

// ==================== ADDITIONAL FRONTEND GENERATORS ====================

export function generateReactEcommerce(name: string, _description: string, _features: string[]): ProjectFile[] {
  return [
    {
      path: 'package.json',
      language: 'json',
      content: `{
  "name": "${name}",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-router-dom": "^6.21.1"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.2.1",
    "vite": "^5.0.8"
  }
}`,
    },
    {
      path: 'src/App.jsx',
      language: 'javascript',
      content: `import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Product from './pages/Product';
import Cart from './pages/Cart';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product/:id" element={<Product />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;`,
    },
    {
      path: 'src/pages/Home.jsx',
      language: 'javascript',
      content: `function Home() {
  const products = Array(8).fill(null).map((_, i) => ({
    id: i + 1,
    name: \`Product \${idx + 1}\`,
    price: (i + 1) * 10.99
  }));

  return (
    <div style={{ padding: '20px' }}>
      <h1>🛒 ${name}</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px' }}>
        {products.map(p => (
          <div key={p.id} style={{ border: '1px solid #ddd', padding: '15px', borderRadius: '8px' }}>
            <div style={{ height: '150px', background: '#f0f0f0', marginBottom: '10px' }} />
            <h3>{p.name}</h3>
            <p style={{ color: '#e67e22', fontWeight: 'bold' }}>\$\{prod.price\}</p>
            <button style={{ background: '#3498db', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '4px', cursor: 'pointer' }}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;`,
    },
    {
      path: 'README.md',
      language: 'markdown',
      content: `# ${name}

React E-commerce Application

## Features

- 🛒 Product catalog
- 🛍️ Shopping cart
- 📱 Responsive design

## Setup

\`\`\`bash
npm install
npm run dev
\`\`\`
`,
    },
  ];
}

export function generateAngular(name: string, _description: string, _features: string[]): ProjectFile[] {
  const safeName = name.replace(/-/g, '-');
  return [
    {
      path: 'package.json',
      language: 'json',
      content: `{
  "name": "${safeName}",
  "version": "1.0.0",
  "scripts": {
    "start": "ng serve",
    "build": "ng build",
    "test": "ng test"
  },
  "dependencies": {
    "@angular/core": "^17.0.0",
    "@angular/common": "^17.0.0",
    "@angular/router": "^17.0.0",
    "rxjs": "^7.8.1",
    "tslib": "^2.6.2",
    "zone.js": "^0.14.3"
  },
  "devDependencies": {
    "@angular/cli": "^17.0.0",
    "@angular/compiler-cli": "^17.0.0",
    "typescript": "^5.2.2"
  }
}`,
    },
    {
      path: 'src/app/app.component.ts',
      language: 'typescript',
      content: `import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  template: \`
    <div style="text-align: center; padding: 50px;">
      <h1>${name}</h1>
      <p>Welcome to your Angular application!</p>
      <button (click)="count = count + 1" style="padding: 10px 20px; margin-top: 20px;">
        Count: {{ count }}
      </button>
    </div>
  \`,
  styles: []
})
export class AppComponent {
  count = 0;
}`,
    },
    {
      path: 'README.md',
      language: 'markdown',
      content: `# ${name}

Angular Application

## Setup

\`\`\`bash
npm install
npm start
\`\`\`
`,
    },
  ];
}

export function generateSvelte(name: string, _description: string, _features: string[]): ProjectFile[] {
  return [
    {
      path: 'package.json',
      language: 'json',
      content: `{
  "name": "${name}",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "svelte": "^4.2.8"
  },
  "devDependencies": {
    "@sveltejs/vite-plugin-svelte": "^3.0.1",
    "vite": "^5.0.8"
  }
}`,
    },
    {
      path: 'src/App.svelte',
      language: 'svelte',
      content: `<script>
  let count = 0;
  
  function increment() {
    count += 1;
  }
</script>

<main>
  <h1>${name}</h1>
  <p>Count: {count}</p>
  <button on:click={increment}>Increment</button>
</main>

<style>
  main {
    text-align: center;
    padding: 50px;
  }
  button {
    padding: 10px 20px;
    background: #ff3e00;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
  }
</style>`,
    },
    {
      path: 'README.md',
      language: 'markdown',
      content: `# ${name}

Svelte Application

## Setup

\`\`\`bash
npm install
npm run dev
\`\`\`
`,
    },
  ];
}
